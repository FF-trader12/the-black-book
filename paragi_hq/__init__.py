"""Paragi HQ: the owner's full-screen 3D command map of every Paragi Ltd project.

Flask blueprint "hq" mounted at /hq. Admin only (session["admin"] is True), read-only, and nothing here can change a
bot, money or a setting. Data comes from:
  * paragi_hq/data/map.json: the Paragi Command Centre snapshot (projects, threads, skills, links). Rebuild it with
    `node paragi_hq/tools/build_map_data.mjs`, or point HQ_MAP_JSON at a newer file (hook for a scheduled refresh).
  * GitHub, live: repos, open PRs and recent commits for HQ_GITHUB_OWNER (default FF-trader12), read server-side with
    the optional read-only token GITHUB_TOKEN (or HQ_GITHUB_TOKEN) set in the host settings. Cached for a few minutes.
The AI brain is not connected yet: /hq/api/ask answers with a clear "not connected" placeholder (see brain.py).
"""
import json
import os
import re
from datetime import datetime, timezone
from functools import wraps
from pathlib import Path

from flask import Blueprint, current_app, jsonify, redirect, render_template, request, session, url_for

import threading
import time

import requests

from . import blackjack, brain, github_live, markets, people

try:
    from paragi import accounts
except ImportError:  # HQ on its own
    accounts = None

HERE = Path(__file__).resolve().parent
bp = Blueprint("hq", __name__, url_prefix="/hq", template_folder="templates",
               static_folder="static", static_url_path="/static")

STALE_AFTER_HOURS = 48


def is_admin():
    return session.get("admin") is True


def me():
    """The signed-in admin: {name, role}. Sessions from before multi-admin logins are the owner's."""
    owner = accounts.owner_name() if accounts else "admin"
    return {"name": session.get("user") or owner, "role": session.get("role") or "owner"}


def sees_money():
    return me()["role"] in ("owner", "full")


_store = None


def store():
    global _store
    if _store is None:
        _store = current_app.config.get("PRESENCE_STORE") or people.Store()
    return _store


def json_post_ok():
    # JSON-only POSTs: a cross-site form can't send application/json, and the session cookie is SameSite=Lax.
    return request.is_json and request.headers.get("X-Requested-With") == "paragi"


def admin_required(api=False):
    def deco(fn):
        @wraps(fn)
        def inner(*a, **kw):
            if not is_admin():
                if api:
                    return jsonify(error="login required"), 401
                try:
                    return redirect(url_for("login", next=request.path))
                except Exception:  # app without a "login" endpoint
                    return "Login required", 401
            return fn(*a, **kw)
        return inner
    return deco


MAP_URL_TTL = 600
_map_cache = {"at": 0.0, "data": None, "url": None}
_map_lock = threading.Lock()


def _bundled_snapshot():
    path = Path(os.getenv("HQ_MAP_JSON") or HERE / "data" / "map.json")
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def _fetch_map(url):
    headers = {"User-Agent": "paragi-hq", "Accept": "application/json"}
    token = (os.getenv("HQ_GITHUB_TOKEN") or os.getenv("GITHUB_TOKEN") or "").strip()
    host = url.split("/")[2] if url.count("/") >= 2 else ""
    if token and host in ("api.github.com", "raw.githubusercontent.com"):
        headers["Authorization"] = f"Bearer {token}"  # read-only token, server-side only
        if host == "api.github.com":
            headers["Accept"] = "application/vnd.github.raw+json"
    r = requests.get(url, headers=headers, timeout=8)
    r.raise_for_status()
    data = r.json()
    validate_map(data)
    return data


def validate_map(data):
    """Raises ValueError unless this looks like a whole Paragi HQ map (so a half-written refresh never replaces a good one)."""
    if not isinstance(data, dict) or not _parse_ts(data.get("snapshot")):
        raise ValueError("not a Paragi HQ map")
    dists, projs = data.get("districts"), data.get("projects")
    if not isinstance(dists, list) or not dists or not isinstance(projs, list) or len(projs) < 3:
        raise ValueError("map has no districts or projects")
    ids = {d.get("id") for d in dists if isinstance(d, dict)}
    for p in projs:
        if not isinstance(p, dict) or not p.get("id") or not p.get("name") or p.get("district") not in ids:
            raise ValueError("map project is missing its id, name or district")
        if p.get("status") not in ("needs", "run", "build", "idle") or not isinstance(p.get("children", []), list):
            raise ValueError("map project has an unknown status")
    if data.get("checked_at") is not None and not _parse_ts(data["checked_at"]):
        raise ValueError("bad checked_at")
    return data


def load_snapshot(now=None):
    """The project map.

    HQ_MAP_URL (https, e.g. a GitHub contents URL on a data branch) lets a scheduled refresh publish a newer map without
    a deploy; it is re-read every 10 minutes. If it fails, the last good copy or the bundled map.json is used, and the
    reply says so. HQ_MAP_JSON points at a local file instead.
    """
    url = (os.getenv("HQ_MAP_URL") or "").strip()
    if not url.startswith("https://"):
        return _bundled_snapshot()
    now = now or time.time()
    with _map_lock:
        if _map_cache["data"] is not None and _map_cache["url"] == url and now - _map_cache["at"] < MAP_URL_TTL:
            return json.loads(json.dumps(_map_cache["data"]))
    try:
        data = _fetch_map(url)
    except (requests.RequestException, ValueError, KeyError) as e:
        with _map_lock:
            good = _map_cache["data"] if _map_cache["url"] == url else None
        data = json.loads(json.dumps(good)) if good else _bundled_snapshot()
        data["source_error"] = f"Couldn't read the live map ({type(e).__name__}); showing the {'last good' if good else 'built-in'} copy."
        return data
    with _map_lock:
        _map_cache.update(at=now, data=data, url=url)
    return json.loads(json.dumps(data))


_MONEY = re.compile(r"[−\-+]?(?:£|\$|€)\s?\d[\d,]*(?:\.\d+)?(?:k|m)?|[−\-+]?\d[\d,]*(?:\.\d+)?\s?(?:%|SOL\b)|\bPF\s?\d[\d,]*(?:\.\d+)?", re.I)


def scrub(text):
    """Demo mode: hide every money, percent and score figure (for screenshots and clips)."""
    if not isinstance(text, str):
        return text
    return _MONEY.sub("•••", text)


def demo_copy(data):
    def walk(v, key=None):
        if isinstance(v, dict):
            return {k: walk(x, k) for k, x in v.items()}
        if isinstance(v, list):
            return [walk(x, key) for x in v]
        if key in ("url", "claude", "id", "district", "status", "kind", "at", "from", "to", "snapshot"):
            return v
        return scrub(v)
    out = walk(data)
    out["demo"] = True
    return out


CHECK_LATE_HOURS = 36  # the refresh runs daily; a miss of more than half a day is flagged


def _parse_ts(v):
    try:
        return datetime.fromisoformat(str(v).replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None


def _days(h):
    d = max(0, round(h / 24))
    return f"{d} day" if d == 1 else f"{d} days"


def _ago(h):
    if h < 1:
        return "just now" if h < 0.1 else f"{round(h * 60)} min ago"
    if h < 36:
        return f"{round(h)}h ago"
    return _days(h) + " ago"


def with_freshness(data, now=None):
    """Adds age_hours, stale and a ready-to-show freshness block.

    Two clocks: `snapshot` is when the Paragi Command Centre itself was last updated, and `checked_at` is when the
    scheduled refresh last read it successfully. So HQ can tell "the refresh is broken" apart from "the source is old".
    freshness.level: ok (fresh), stale (source old but refresh working), late (refresh missed), error (refresh failed
    right now), off (no auto-refresh set up). Every level but ok also sets stale=True.
    """
    now = now or datetime.now(timezone.utc)
    snap = _parse_ts(data.get("snapshot")) or now
    age_h = (now - snap).total_seconds() / 3600
    data["age_hours"] = round(age_h, 1)
    checked = _parse_ts(data.get("checked_at"))
    check_h = (now - checked).total_seconds() / 3600 if checked else None
    data["check_age_hours"] = round(check_h, 1) if check_h is not None else None
    when = f"{snap.day} {snap:%b %H:%M}"
    src_old = age_h > STALE_AFTER_HOURS
    src = f"The Command Centre was last updated {when} UTC ({_ago(age_h)})."
    if data.get("source_error"):
        level, label, short = "error", "MAP REFRESH FAILED", "REFRESH FAILED"
        detail = data["source_error"] + " " + src
    elif check_h is None:
        level = "off" if src_old else "ok"
        label = f"DATA {_days(age_h).upper()} OLD" if src_old else "LIVE"
        short = label
        detail = src + " Auto-refresh isn't switched on, so this is the copy built into the site."
    elif check_h > CHECK_LATE_HOURS:
        level, label, short = "late", f"REFRESH LATE · LAST {_ago(check_h).upper()}", "REFRESH LATE"
        detail = f"The daily map refresh last worked {_ago(check_h)}, so it may have stopped. " + src
    elif src_old:
        level, label = "stale", f"CHECKED {_ago(check_h).upper()} · SOURCE {_days(age_h).upper()} OLD"
        short = f"SOURCE {_days(age_h).upper()} OLD"
        detail = (f"The refresh is working (last check {_ago(check_h)}), but the Command Centre itself hasn't been "
                  f"updated since {when} UTC. Ask Paragi HQ to refresh the command centre.")
    else:
        level, label, short = "ok", f"LIVE · CHECKED {_ago(check_h).upper()}", "LIVE"
        detail = f"Checked {_ago(check_h)}. " + src
    data["stale"] = level != "ok"
    data["freshness"] = {"level": level, "label": label, "short": short, "detail": detail}
    return data


def demo_on():
    """Demo figures: ?demo=1, or PARAGI_DEMO=1 in the host settings (same switch as the dashboard)."""
    return bool(request.args.get("demo")) or os.getenv("PARAGI_DEMO", "") == "1"


@bp.after_request
def _headers(resp):
    resp.headers.setdefault("Cache-Control", "no-store")
    resp.headers.setdefault("X-Robots-Tag", "noindex, nofollow")
    return resp


LOGIN_ERRORS = {
    "1": "That username or password isn't right.",
    "locked": "Too many tries. Wait 15 minutes and try again.",
    "setup": "Login isn't set up yet. Add ADMIN_PASSWORD in Render's environment settings.",
}


@bp.route("/")
def page():
    """Logged out: the research ball asks for the admin login (no project data is sent). Logged in: the map."""
    if not is_admin():
        has_login = "login" in current_app.view_functions
        return render_template("hq_gate.html", has_login=has_login, standby=bool(request.args.get("standby")),
                               error=LOGIN_ERRORS.get(request.args.get("err", ""))), 200
    vf = current_app.view_functions
    money_ok = sees_money()
    links = {"summary": url_for("api_summary") if "api_summary" in vf and money_ok else "",
             "money": url_for("money") if "money" in vf and money_ok else "",
             "admins": url_for("admins") if "admins" in vf and me()["role"] == "owner" else ""}
    if request.args.get("view") == "palace":
        return render_template("hq_palace.html", demo=demo_on(), links=links, me=me())
    if request.args.get("classic"):
        return render_template("hq.html", locked=False, demo=demo_on())
    return render_template("hq_lab.html", demo=demo_on(), links=links, me=me())


@bp.route("/api/map")
@admin_required(api=True)
def api_map():
    data = with_freshness(load_snapshot())
    if demo_on() or not sees_money():  # logins without money access get every figure masked
        data = demo_copy(data)
    data["brain"] = brain.status()
    return jsonify(data)


@bp.route("/api/github")
@admin_required(api=True)
def api_github():
    return jsonify(github_live.snapshot())


@bp.route("/api/markets")
@admin_required(api=True)
def api_markets():
    """Live prices (free, keyless sources). ?charts=1 adds candles for the Trading Den wall."""
    return jsonify(markets.snapshot(charts=request.args.get("charts") == "1"))


@bp.route("/api/me")
@admin_required(api=True)
def api_me():
    m = me()
    return jsonify(name=m["name"], role=m["role"], owner=m["role"] == "owner", money=sees_money(),
                   characters=list(people.CHARACTERS), skins=people.SKINS)


@bp.route("/api/presence", methods=["POST"])
@admin_required(api=True)
def api_presence():
    """Heartbeat from the Palace (about once a second): where I am, my character, which table I'm sitting at.
    Answers with everyone else who is in the Palace and the seat I was given."""
    if not json_post_ok():
        return jsonify(error="bad request"), 400
    m = me()
    body = request.get_json(silent=True) or {}
    if body.get("leave"):
        people.leave(store(), m["name"].lower())
        return jsonify(ok=True)
    return jsonify(people.heartbeat(store(), m["name"].lower(), m["name"], m["role"], body))


@bp.route("/api/chat", methods=["GET", "POST"])
@admin_required(api=True)
def api_chat():
    """The meeting table chat, shared by everyone signed in. Clears after 24 hours or a server restart."""
    if request.method == "POST":
        if not json_post_ok():
            return jsonify(error="bad request"), 400
        msg = people.say(store(), me()["name"], (request.get_json(silent=True) or {}).get("text"))
        if not msg:
            return jsonify(error="empty"), 400
    try:
        after = max(0, int(request.args.get("after", "0")))
    except ValueError:
        after = 0
    return jsonify(people.chat_since(store(), after))


@bp.route("/api/bj", methods=["GET", "POST"])
@admin_required(api=True)
def api_bj():
    """The shared blackjack table (play chips only): GET to watch, POST {"a": "sit"|"bet"|"hit"|...} to play."""
    body = {"a": "look"}
    if request.method == "POST":
        if not json_post_ok():
            return jsonify(error="bad request"), 400
        body = request.get_json(silent=True) or {}
    m = me()
    return jsonify(blackjack.act(store(), m["name"].lower(), m["name"], body))


@bp.route("/api/ask", methods=["POST"])
@admin_required(api=True)
def api_ask():
    q = ((request.get_json(silent=True) or {}).get("q") or "").strip()[:500]
    return jsonify(brain.answer(q))


def init_app(app):
    """Register Paragi HQ on an app. Safe to call once."""
    if "hq" not in app.blueprints:
        app.register_blueprint(bp)
    return app
