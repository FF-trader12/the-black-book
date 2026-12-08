"""Who is in the Palace right now: positions, characters, seats at the meeting tables and the table chat.

Render runs several gunicorn workers on one machine, so this lives in one small JSON file under the temp folder,
guarded by an exclusive file lock (the same approach as the login lockout). It is only "right now" data: people drop
off 12 seconds after their last heartbeat, and the chat keeps the last 24 hours. A restart clears it, which is fine.
Nothing here touches money, bots or settings.
"""
import json
import os
import re
import tempfile
import threading
import time

try:
    import fcntl
except ImportError:  # Windows: memory only
    fcntl = None

GONE_AFTER = 12
CHAT_KEEP_SECONDS = 24 * 3600
CHAT_KEEP = 200
CHAT_MAX_LEN = 400

# Character parts people can mix (drawn in the browser by paragi_hq/frontend/avatar.js; keep the lists in step).
CHOICES = {
    "char": ("threepiece", "suit", "coat", "uniform", "hoodie", "tee", "robot"),  # the outfit
    "hairstyle": ("slick", "short", "quiff", "buzz", "long", "bun", "afro", "bald"),
    "beard": ("none", "stubble", "beard", "goatee", "moustache"),
    "hat": ("none", "cap", "capback", "beanie", "captain", "headset"),
    "glasses": ("none", "round", "square", "shades"),
    "tie": ("none", "tie", "bow"),
    "shoes": ("formal", "trainers", "boots"),
}
NUMBERS = {"skin": 8, "hair": 8, "build": 3, "height": 3}
COLOUR_KEYS = {"colour": "#c9a25a", "top": "#16161b", "legs": "#16161b"}
LOOK_KEYS = tuple(CHOICES) + tuple(NUMBERS) + tuple(COLOUR_KEYS)
CHARACTERS = CHOICES["char"]
SKINS = NUMBERS["skin"]
HAIRS = NUMBERS["hair"]
# Meeting tables. Boardroom: seat 0 is the head of the table and is kept for the owner; 1-12 are the side chairs.
TABLES = {"board": 13, "trade": 1}
ROOM_RE = re.compile(r"^[a-z_0-9]{1,16}$")
COLOUR_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


class Store:
    def __init__(self, path=None):
        self.path = path or os.getenv("PARAGI_PRESENCE_FILE") or os.path.join(tempfile.gettempdir(), "paragi-presence.json")
        self._mem, self._lock = {}, threading.Lock()

    def update(self, fn):
        now = time.time()
        with self._lock:
            if fcntl is not None:
                try:
                    with open(self.path, "a+", encoding="utf-8") as f:
                        fcntl.flock(f, fcntl.LOCK_EX)
                        try:
                            f.seek(0)
                            raw = f.read()
                            try:
                                data = json.loads(raw) if raw.strip() else {}
                            except ValueError:
                                data = {}
                            data = prune(data, now)
                            out = fn(data, now)
                            f.seek(0)
                            f.truncate()
                            json.dump(data, f)
                            f.flush()
                        finally:
                            fcntl.flock(f, fcntl.LOCK_UN)
                    return out
                except OSError:
                    pass
            self._mem = prune(self._mem, now)
            return fn(self._mem, now)


def prune(data, now):
    if not isinstance(data, dict):
        data = {}
    people = data.get("people") if isinstance(data.get("people"), dict) else {}
    chat = data.get("chat") if isinstance(data.get("chat"), list) else []
    data["people"] = {k: p for k, p in people.items() if isinstance(p, dict) and now - p.get("at", 0) < GONE_AFTER}
    data["chat"] = [m for m in chat if isinstance(m, dict) and now - m.get("at", 0) < CHAT_KEEP_SECONDS][-CHAT_KEEP:]
    data["seq"] = int(data.get("seq", 0) or 0)
    return data


def _num(v, lo, hi, default=0.0):
    try:
        v = float(v)
    except (TypeError, ValueError):
        return default
    if v != v:  # NaN
        return default
    return round(max(lo, min(hi, v)), 3)


def clean_look(raw):
    """Only known parts, numbers in range and #rrggbb colours get through. No outfit means "still choosing"."""
    raw = raw if isinstance(raw, dict) else {}
    out = {}
    for k, allowed in CHOICES.items():
        v = raw.get(k)
        out[k] = v if v in allowed else (None if k == "char" else allowed[0])
    for k, n in NUMBERS.items():
        out[k] = int(_num(raw.get(k), 0, n - 1, default=1 if k in ("build", "height") else 0))
    for k, default in COLOUR_KEYS.items():
        v = raw.get(k)
        out[k] = v.lower() if isinstance(v, str) and COLOUR_RE.match(v) else default
    return out


CAR_MODELS = ("vento", "saetta", "nera")
KIT_RE = re.compile(r"^[0-9]{7}$")  # workshop upgrades: aero, rims, lowered, exhaust, engine, tyres, calipers
PAINT_RE = re.compile(r"^[A-Za-z ]{1,24}$")


def clean_car(raw):
    """The car someone is driving round the estate, if any: a known model, a paint name and where it is."""
    if not isinstance(raw, dict):
        return None
    if raw.get("m") == "jet":  # the private jet: it flies further out than the cars drive, and has height, pitch and bank
        return {"m": "jet", "p": "", "x": _num(raw.get("x"), -4000, 4000), "z": _num(raw.get("z"), -4000, 4000), "y": _num(raw.get("y"), 0, 3000),
                "h": _num(raw.get("h"), -1000, 1000), "a": _num(raw.get("a"), -1.2, 1.2), "b": _num(raw.get("b"), -1.2, 1.2), "v": _num(raw.get("v"), -60, 120), "k": ""}
    if raw.get("m") not in CAR_MODELS:
        return None
    paint = raw.get("p") if isinstance(raw.get("p"), str) and PAINT_RE.match(raw.get("p")) else ""
    return {"m": raw["m"], "p": paint, "x": _num(raw.get("x"), -800, 800), "z": _num(raw.get("z"), -800, 800),
            "h": _num(raw.get("h"), -1000, 1000), "v": _num(raw.get("v"), -60, 120),
            "k": raw["k"] if isinstance(raw.get("k"), str) and KIT_RE.fullmatch(raw["k"]) else ""}


def _seat_for(data, key, is_owner, table):
    """Keep the seat already held at this table, else the first free one. The boardroom head is the owner's."""
    seats = TABLES.get(table)
    if not seats:
        return None
    taken = {p["seat"][1]: k for k, p in data["people"].items() if k != key and p.get("seat") and p["seat"][0] == table}
    mine = data["people"].get(key, {}).get("seat")
    if mine and mine[0] == table and mine[1] not in taken:
        return mine[1]
    order = list(range(seats))
    if table == "board":
        order = [0] if is_owner and 0 not in taken else []
        order += list(range(1, seats))
    for i in order:
        if i not in taken:
            return i
    return None


def heartbeat(store, key, name, role, raw):
    """Record where this person is and what they look like. raw['sit'] names a table to sit at (or null to stand).
    Returns (my seat or None, everyone else, chat sequence number)."""
    raw = raw if isinstance(raw, dict) else {}
    look = clean_look(raw)
    room = raw.get("room") if isinstance(raw.get("room"), str) and ROOM_RE.match(raw.get("room")) else ""
    pos = {"x": _num(raw.get("x"), -800, 800), "y": _num(raw.get("y"), 0, 400), "z": _num(raw.get("z"), -800, 800),
           "ry": _num(raw.get("ry"), -100, 100), "moving": bool(raw.get("moving"))}
    sit = raw.get("sit") if raw.get("sit") in TABLES else None
    car = clean_car(raw.get("car"))

    def fn(data, now):
        seat = None
        if sit:
            i = _seat_for(data, key, role == "owner", sit)
            seat = [sit, i] if i is not None else None
        data["people"][key] = {"name": name, "role": role, "at": now, "room": room, "seat": seat, "car": car, **pos, **look}
        others = [{"name": p["name"], "owner": p.get("role") == "owner", "room": p.get("room", ""), "seat": p.get("seat"),
                   "x": p.get("x", 0), "y": p.get("y", 0), "z": p.get("z", 0), "ry": p.get("ry", 0), "moving": p.get("moving", False), "car": p.get("car"), **{k: p.get(k) for k in LOOK_KEYS}, "ago": round(now - p.get("at", now), 1)}
                  for k, p in sorted(data["people"].items()) if k != key]
        return seat, others, data["seq"]
    seat, others, seq = store.update(fn)
    return {"seat": seat, "sit_wanted": sit, "people": others, "chat_seq": seq}


def leave(store, key):
    store.update(lambda d, now: d["people"].pop(key, None))


def say(store, name, text):
    text = re.sub(r"\s+", " ", text if isinstance(text, str) else "").strip()[:CHAT_MAX_LEN]
    if not text:
        return None

    def fn(data, now):
        data["seq"] += 1
        msg = {"id": data["seq"], "at": now, "name": name, "text": text}
        data["chat"].append(msg)
        data["chat"] = data["chat"][-CHAT_KEEP:]
        return msg
    return store.update(fn)


def chat_since(store, after=0):
    def fn(data, now):
        return [dict(m, at=int(m["at"])) for m in data["chat"] if m.get("id", 0) > after], data["seq"]
    msgs, seq = store.update(fn)
    return {"messages": msgs[-100:], "seq": seq}
