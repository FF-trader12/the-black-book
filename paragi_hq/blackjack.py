"""The shared blackjack table in the Palace: one dealer, one shoe, up to five seats, everyone taking turns.

Play chips only. Each browser keeps its own chip count; the table only says what each hand won or lost, and the
browser adds that to its own chips once per round. Nothing here is money, and nothing is kept past a restart.

The table lives in the same small locked JSON file as presence (people.Store), under the key "bj", and moves on
lazily: every read or action first applies whatever deadlines have passed (betting window, turn timer, results).
"""
import secrets

SEATS = 5
BET_WAIT = 10       # seconds after the first bet before the deal (or sooner, once everyone seated has bet)
TURN_TIME = 30      # seconds for each player's turn, then they stand
SHOW_TIME = 7       # seconds the results stay up
GONE_AFTER = 25     # a seat with no poll for this long is freed (they stand if mid-hand)
MAX_BET = 1_000_000
RANKS = "A23456789TJQK"
SUITS = "SHDC"
_rng = secrets.SystemRandom()


def _fresh():
    return {"phase": "bet", "round": 0, "seats": [None] * SEATS, "dealer": [], "turn": None, "deadline": None, "shoe": []}


def _shoe():
    cards = [r + s for _ in range(6) for s in SUITS for r in RANKS]
    _rng.shuffle(cards)
    return cards


def total(cards):
    t = a = 0
    for c in cards:
        r = c[0]
        t += 11 if r == "A" else 10 if r in "TJQK" else int(r)
        a += r == "A"
    while t > 21 and a:
        t -= 10
        a -= 1
    return t


def _table(data):
    t = data.get("bj")
    if not isinstance(t, dict) or not isinstance(t.get("seats"), list) or len(t["seats"]) != SEATS:
        t = data["bj"] = _fresh()
    return t


def _draw(t):
    if len(t["shoe"]) < 60:
        t["shoe"] = _shoe()
    return t["shoe"].pop()


def _seat_of(t, key):
    for i, s in enumerate(t["seats"]):
        if s and s["key"] == key:
            return i
    return None


def _in_hand(s):
    return bool(s and s.get("cards"))


def _deal(t, now):
    players = [i for i, s in enumerate(t["seats"]) if s and s.get("bet", 0) > 0]
    if not players:
        t["deadline"] = None
        return
    t["round"] += 1
    t["dealer"] = []
    for i in players:
        s = t["seats"][i]
        s.update(cards=[], state="in", doubled=False, net=None, result=None)
    for _ in range(2):
        for i in players:
            t["seats"][i]["cards"].append(_draw(t))
        t["dealer"].append(_draw(t))
    for i in players:
        if total(t["seats"][i]["cards"]) == 21:
            t["seats"][i]["state"] = "bj"
    t["phase"] = "play"
    if total(t["dealer"]) == 21:  # the dealer peeks: blackjack ends the hand at once
        _settle(t, now)
        return
    t["turn"] = -1
    _next_turn(t, now)


def _next_turn(t, now):
    i = t["turn"] if t["turn"] is not None else -1
    for j in range(i + 1, SEATS):
        s = t["seats"][j]
        if s and s.get("state") == "in":
            t["turn"], t["deadline"] = j, now + TURN_TIME
            return
    _dealer_plays(t, now)


def _dealer_plays(t, now):
    t["turn"] = None
    live = [s for s in t["seats"] if _in_hand(s) and s.get("state") == "stand"]
    if live:
        while total(t["dealer"]) < 17:
            t["dealer"].append(_draw(t))
    _settle(t, now)


def _settle(t, now):
    d = total(t["dealer"])
    dbj = d == 21 and len(t["dealer"]) == 2
    for s in t["seats"]:
        if not _in_hand(s):
            continue
        bet, p = s["bet"], total(s["cards"])
        pbj = s.get("state") == "bj"
        if s.get("state") == "bust":
            s["result"], s["net"] = "lose", -bet
        elif pbj and dbj:
            s["result"], s["net"] = "push", 0
        elif pbj:
            s["result"], s["net"] = "bj", bet * 3 // 2
        elif dbj or (d <= 21 and d > p):
            s["result"], s["net"] = "lose", -bet
        elif d > 21 or p > d:
            s["result"], s["net"] = "win", bet
        else:
            s["result"], s["net"] = "push", 0
        if s.get("state") == "in":
            s["state"] = "stand"
    t["phase"], t["turn"] = "show", None
    # leave time for the browsers to play out the dealer's cards before the results clear
    t["deadline"] = now + SHOW_TIME + 0.7 * max(0, len(t["dealer"]) - 2)


def _reset(t):
    t["phase"], t["dealer"], t["turn"], t["deadline"] = "bet", [], None, None
    for i, s in enumerate(t["seats"]):
        if not s:
            continue
        if s.get("leaving"):
            t["seats"][i] = None
            continue
        s.update(last=s.get("bet", 0) // (2 if s.get("doubled") else 1), bet=0, cards=[], state=None, doubled=False, net=None, result=None)


def advance(t, now):
    for i, s in enumerate(t["seats"]):
        if s and now - s.get("seen", now) > GONE_AFTER:
            if _in_hand(s) and t["phase"] == "play":
                s["leaving"] = True
                if s.get("state") == "in":
                    s["state"] = "stand"
            elif not (_in_hand(s) and t["phase"] == "show"):
                t["seats"][i] = None
    for _ in range(12):
        ph = t["phase"]
        if ph == "bet":
            seated = [s for s in t["seats"] if s]
            bets = [s for s in seated if s.get("bet", 0) > 0]
            if bets and (len(bets) == len(seated) or (t["deadline"] and now >= t["deadline"])):
                _deal(t, now)
                continue
            if not bets:
                t["deadline"] = None
        elif ph == "play":
            s = t["seats"][t["turn"]] if t["turn"] is not None else None
            if not s or s.get("state") != "in":
                _next_turn(t, now)
                continue
            if now >= t["deadline"]:
                s["state"] = "stand"
                _next_turn(t, now)
                continue
        elif ph == "show" and now >= t["deadline"]:
            _reset(t)
            continue
        break


def public(t, key, now):
    """What a browser sees: every seat, the dealer (hole card hidden until the dealer plays), whose turn and the clock."""
    me = _seat_of(t, key)
    hide = t["phase"] == "play"
    seats = []
    for i, s in enumerate(t["seats"]):
        if not s:
            seats.append(None)
            continue
        seats.append({"name": s["name"], "me": i == me, "bet": s.get("bet", 0), "cards": s.get("cards", []),
                      "total": total(s["cards"]) if s.get("cards") else 0, "state": s.get("state"), "doubled": bool(s.get("doubled")),
                      "result": s.get("result"), "net": s.get("net"), "last": s.get("last", 0)})
    dealer = list(t["dealer"])
    if hide and len(dealer) > 1:
        dealer = [dealer[0], None]
    return {"phase": t["phase"], "round": t["round"], "turn": t["turn"], "seat": me, "seats": seats, "dealer": dealer,
            "dealer_total": total([c for c in dealer if c]) if dealer else 0,
            "left": round(max(0.0, t["deadline"] - now), 1) if t["deadline"] else None}


def _clean_amount(v):
    try:
        return max(0, min(MAX_BET, int(v)))
    except (TypeError, ValueError):
        return 0


def act(store, key, name, body):
    """One poll or action from a browser. body: {"a": "look"|"sit"|"leave"|"bet"|"hit"|"stand"|"double", ...}."""
    body = body if isinstance(body, dict) else {}
    a = body.get("a") or "look"

    def fn(data, now):
        t = _table(data)
        i = _seat_of(t, key)
        if i is not None:
            t["seats"][i]["seen"] = now
            t["seats"][i]["name"] = name
        advance(t, now)
        i = _seat_of(t, key)
        err = None
        if a == "sit":
            if i is None:
                want = body.get("seat")
                free = [j for j, s in enumerate(t["seats"]) if not s]
                if not free:
                    err = "The table is full."
                else:
                    j = want if isinstance(want, int) and want in free else free[len(free) // 2]
                    t["seats"][j] = {"key": key, "name": name, "seen": now, "bet": 0, "cards": [], "state": None, "last": 0}
        elif a == "leave":
            if i is not None:
                s = t["seats"][i]
                if _in_hand(s) and t["phase"] in ("play", "show"):
                    s["leaving"] = True
                    if s.get("state") == "in":
                        s["state"] = "stand"
                else:
                    t["seats"][i] = None
        elif i is None:
            err = None if a == "look" else "Take a seat first."
        elif a == "bet":
            s = t["seats"][i]
            if t["phase"] != "bet":
                err = "Bets are closed for this hand."
            else:
                amt = min(_clean_amount(body.get("amount")), _clean_amount(body.get("have", MAX_BET)))
                s["bet"] = amt
                if amt and not t["deadline"]:
                    t["deadline"] = now + BET_WAIT
        elif a in ("hit", "stand", "double"):
            s = t["seats"][i]
            if t["phase"] != "play" or t["turn"] != i or s.get("state") != "in":
                err = "It isn't your turn."
            elif a == "hit":
                s["cards"].append(_draw(t))
                p = total(s["cards"])
                if p > 21:
                    s["state"] = "bust"
                elif p == 21:
                    s["state"] = "stand"
                t["deadline"] = now + TURN_TIME
            elif a == "stand":
                s["state"] = "stand"
            elif a == "double":
                if len(s["cards"]) != 2 or _clean_amount(body.get("have", 0)) < s["bet"] * 2:
                    err = "You can only double on your first two cards, with enough chips."
                else:
                    s["bet"] *= 2
                    s["doubled"] = True
                    s["cards"].append(_draw(t))
                    s["state"] = "bust" if total(s["cards"]) > 21 else "stand"
        advance(t, now)
        out = public(t, key, now)
        if err:
            out["error"] = err
        return out
    return store.update(fn)
