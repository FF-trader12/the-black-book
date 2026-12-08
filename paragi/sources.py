"""Read-only data loading for each business.

Rules this module enforces:
  * It only ever makes GET requests. It never writes to a business, bot or strategy.
  * Only whitelisted summary fields survive. Balances, open trades, positions,
    keys or anything else a feed might include are dropped before display.
  * Missing, failing or old data is labelled as such. Nothing is guessed.
"""

import math
import os
import random
import threading
import time
from datetime import date, datetime, timedelta, timezone
from urllib.parse import urlparse

import requests

from . import connectors
from .config import BUSINESSES

FEED_TIMEOUT_SECONDS = 6
CACHE_SECONDS = 60
MAX_LIST_ITEMS = 8
MAX_TEXT = 160
MAX_DAYS = 14

# Status values shown on the dashboard.
LIVE, STALE, MISSING, ERROR, DEMO = "live", "stale", "missing", "error", "demo"

_cache = {"at": 0.0, "data": None}
_cache_lock = threading.Lock()


def utcnow():
    return datetime.now(timezone.utc)


def stale_after():
    try:
        return timedelta(hours=float(os.getenv("PARAGI_STALE_HOURS", "36")))
    except ValueError:
        return timedelta(hours=36)


def demo_mode():
    return os.getenv("PARAGI_DEMO", "").strip().lower() in ("1", "true", "yes", "on")


# --------------------------------------------------------------------------- #
# Cleaning helpers
# --------------------------------------------------------------------------- #

def _num(v):
    if isinstance(v, bool) or v is None:
        return None
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return f if math.isfinite(f) else None


def _text(v):
    if not isinstance(v, str):
        return None
    v = " ".join(v.split())
    return v[:MAX_TEXT] if v else None


def _texts(v):
    if not isinstance(v, list):
        return []
    out = []
    for x in v:
        t = _text(x.get("text") if isinstance(x, dict) else x)
        if t:
            out.append(t)
    return out[:MAX_LIST_ITEMS]


def _safe_url(u):
    if not isinstance(u, str):
        return None
    p = urlparse(u.strip())
    if p.scheme != "https" or not p.netloc:
        return None
    return u.strip()


def _week(v):
    v = v if isinstance(v, dict) else {}
    money_in, money_out = _num(v.get("money_in")), _num(v.get("money_out"))
    net = money_in - money_out if money_in is not None and money_out is not None else None
    return {
        "money_in": money_in,
        "money_out": money_out,
        "net": net,
        "wins": _num(v.get("wins")),
        "losses": _num(v.get("losses")),
    }


def _daily(v):
    if not isinstance(v, list):
        return []
    rows = []
    for r in v:
        if not isinstance(r, dict):
            continue
        try:
            d = date.fromisoformat(str(r.get("date"))[:10])
        except ValueError:
            continue
        rows.append({"date": d.isoformat(), "money_in": _num(r.get("money_in")), "money_out": _num(r.get("money_out"))})
    rows.sort(key=lambda r: r["date"])
    return rows[-MAX_DAYS:]


def _parse_time(v):
    if not isinstance(v, str):
        return None
    try:
        t = datetime.fromisoformat(v.replace("Z", "+00:00"))
    except ValueError:
        return None
    return t if t.tzinfo else t.replace(tzinfo=timezone.utc)


def parse_links(raw):
    """'Label|https://url,Label 2|https://url2' -> [(label, url)]"""
    out = []
    for part in (raw or "").split(","):
        if "|" not in part:
            continue
        label, url = part.split("|", 1)
        label, url = _text(label), _safe_url(url)
        if label and url:
            out.append((label, url))
    return out


def business_links(biz, feed_links=None):
    links = parse_links(os.getenv(f"{biz.env}_LINKS")) or list(biz.default_links)
    for item in feed_links or []:
        if isinstance(item, dict):
            label, url = _text(item.get("label")), _safe_url(item.get("url"))
            if label and url and (label, url) not in links:
                links.append((label, url))
    return [{"label": l, "url": u} for l, u in links[:MAX_LIST_ITEMS]]


def clean_feed(raw, now=None):
    """Keep only the summary fields the dashboard is allowed to show."""
    now = now or utcnow()
    raw = raw if isinstance(raw, dict) else {}
    as_of = _parse_time(raw.get("as_of"))
    currency = raw.get("currency") if raw.get("currency") in ("GBP", "USD", "EUR") else "GBP"
    return {
        "as_of": as_of.isoformat() if as_of else None,
        "currency": currency,
        "this_week": _week(raw.get("this_week")),
        "last_week": _week(raw.get("last_week")),
        "daily": _daily(raw.get("daily")),
        "wins": _texts(raw.get("wins")),
        "losses": _texts(raw.get("losses")),
        "needs_owner": _texts(raw.get("needs_owner")),
        "links": raw.get("links") if isinstance(raw.get("links"), list) else [],
        "paper": _paper(raw.get("paper")),
    }


# --------------------------------------------------------------------------- #
# Loading
# --------------------------------------------------------------------------- #

def _empty(biz, status, reason):
    return {
        "id": biz.id, "name": biz.name, "tagline": biz.tagline, "glyph": biz.glyph,
        "status": status, "reason": reason, "as_of": None, "age_hours": None, "currency": "GBP",
        "this_week": _week({}), "last_week": _week({}), "daily": [],
        "wins": [], "losses": [], "needs_owner": [], "links": business_links(biz),
        "paper": None, "sources": [],
    }


def load_business(biz, now=None, getter=None):
    now = now or utcnow()
    if demo_mode():
        return demo_business(biz, now)

    url = _safe_url(os.getenv(f"{biz.env}_FEED_URL", ""))
    if not url:
        return from_connectors(biz, now, getter)

    headers = {"Accept": "application/json", "User-Agent": "paragi-dashboard/1.0"}
    token = os.getenv(f"{biz.env}_FEED_TOKEN", "").strip()
    if token:
        headers["Authorization"] = f"Bearer {token}"

    getter = getter or requests.get
    try:
        resp = getter(url, headers=headers, timeout=FEED_TIMEOUT_SECONDS)
        resp.raise_for_status()
        raw = resp.json()
    except Exception as exc:  # noqa: BLE001 - any failure is shown, never guessed around
        out = _empty(biz, ERROR, f"Couldn't read the data source ({type(exc).__name__})")
        return out

    data = clean_feed(raw, now)
    out = _empty(biz, LIVE, "")
    out.update({k: v for k, v in data.items() if k != "links"})
    out["links"] = business_links(biz, data["links"])

    as_of = _parse_time(data["as_of"])
    if not as_of:
        out["status"], out["reason"] = STALE, "Source didn't say when its numbers are from"
    else:
        age = now - as_of
        out["age_hours"] = round(age.total_seconds() / 3600, 1)
        if age > stale_after():
            out["status"], out["reason"] = STALE, f"Last update {_ago(age)}"
    return out


def _paper(v):
    """Paper results (paper trades / paper bets). Kept apart from real money: never in money in/out or the totals."""
    if not isinstance(v, dict) or v.get("unit") not in ("R", "GBP"):
        return None

    def wk(w):
        w = w if isinstance(w, dict) else {}
        return {"pnl": _num(w.get("pnl")), "trades": _num(w.get("trades")), "wins": _num(w.get("wins")), "losses": _num(w.get("losses"))}

    daily = []
    for r in (v.get("daily") if isinstance(v.get("daily"), list) else [])[-MAX_DAYS:]:
        if isinstance(r, dict) and isinstance(r.get("date"), str):
            daily.append({"date": r["date"][:10], "pnl": _num(r.get("pnl"))})
    return {"unit": v["unit"], "this_week": wk(v.get("this_week")), "last_week": wk(v.get("last_week")), "daily": daily,
            "last_closed": _text(v.get("last_closed"))}


def from_connectors(biz, now, getter=None):
    """No feed URL: use the built-in read-only connectors (FIBY proof chain, Betting paper log, money ledger)."""
    parts = connectors.gather(biz.id, now, getter)
    ok = [p for p in parts if "error" not in p]
    errs = [p for p in parts if "error" in p]
    srcs = [{"name": _text(p["source"].get("name")), "kind": p["source"].get("kind"), "status": ERROR if "error" in p else LIVE,
             "note": _text(p.get("error") or p["source"].get("note")), "url": _safe_url(p["source"].get("url"))} for p in parts]
    if not ok:
        if errs:
            out = _empty(biz, ERROR, " · ".join(f"{s['name']}: {s['note']}" for s in srcs))
        else:
            out = _empty(biz, MISSING, "No data source connected yet")
        out["sources"] = srcs
        return out

    out = _empty(biz, LIVE, "")
    out["sources"] = srcs
    for p in ok:
        if "this_week" in p:                                   # real money (ledger)
            out["this_week"], out["last_week"] = _week(p["this_week"]), _week(p["last_week"])
            out["daily"] = _daily(p.get("daily"))
        if p.get("paper") and not out["paper"]:
            out["paper"] = _paper(p["paper"])
        for key in ("wins", "losses", "needs_owner"):
            out[key] = (out[key] + _texts(p.get(key)))[:MAX_LIST_ITEMS]
    paper = out["paper"]
    if paper:
        for wk in ("this_week", "last_week"):
            out[wk]["wins"], out[wk]["losses"] = paper[wk]["wins"], paper[wk]["losses"]
    out["links"] = business_links(biz, [l for p in ok for l in p.get("links") or []])

    # Freshness: every part must be fresh. The oldest part decides, each against its own limit.
    worst, worst_reason = None, ""
    for p, s in zip(ok, [s for s in srcs if s["status"] == LIVE]):
        as_of = _parse_time(p.get("as_of"))
        if not as_of:
            out["status"], out["reason"] = STALE, f"{s['name']} didn't say when its numbers are from"
            continue
        if worst is None or as_of < worst:
            worst = as_of
        limit = timedelta(hours=p["stale_after_hours"]) if p.get("stale_after_hours") else stale_after()
        if now - as_of > limit and out["status"] == LIVE:
            out["status"], worst_reason = STALE, f"{s['name']}: last update {_ago(now - as_of)}"
    if worst:
        out["as_of"] = worst.isoformat()
        out["age_hours"] = round((now - worst).total_seconds() / 3600, 1)
    if worst_reason:
        out["reason"] = worst_reason
    if errs and out["status"] == LIVE:
        out["reason"] = "Some sources failed: " + " · ".join(f"{s['name']}" for s in srcs if s["status"] == ERROR)
    elif paper and out["this_week"]["net"] is None and out["status"] == LIVE:
        out["reason"] = "Paper results only, no real money tracked yet"
    return out


def _ago(delta):
    hours = delta.total_seconds() / 3600
    if hours < 48:
        return f"{int(hours)}h ago"
    return f"{int(hours // 24)} days ago"


def _sum(values):
    vals = [v for v in values if v is not None]
    return sum(vals) if vals else None


def totals(businesses):
    """Paragi-wide totals. Only businesses with real numbers are counted, and the
    result says how many that was, so a partial total is never mistaken for a full one."""
    counted = [b for b in businesses if b["status"] in (LIVE, STALE, DEMO) and b["this_week"]["net"] is not None]
    out = {}
    for wk in ("this_week", "last_week"):
        mi = _sum(b[wk]["money_in"] for b in counted)
        mo = _sum(b[wk]["money_out"] for b in counted)
        out[wk] = {"money_in": mi, "money_out": mo, "net": mi - mo if mi is not None and mo is not None else None}
    out["counted"] = [b["id"] for b in counted]
    out["partial"] = len(counted) < len(businesses)
    return out


def summary(now=None, use_cache=True, getter=None):
    now = now or utcnow()
    with _cache_lock:
        if use_cache and _cache["data"] and time.time() - _cache["at"] < CACHE_SECONDS:
            return _cache["data"]
    businesses = [load_business(b, now, getter) for b in BUSINESSES]
    data = {
        "generated_at": now.isoformat(),
        "demo": demo_mode(),
        "businesses": businesses,
        "totals": totals(businesses),
        "health": {s: sum(1 for b in businesses if b["status"] == s) for s in (LIVE, DEMO, STALE, MISSING, ERROR)},
    }
    with _cache_lock:
        _cache.update(at=time.time(), data=data)
    return data


def clear_cache():
    with _cache_lock:
        _cache.update(at=0.0, data=None)
    connectors.clear_cache()


# --------------------------------------------------------------------------- #
# Demo data: clearly labelled, only when PARAGI_DEMO is on, for previews.
# --------------------------------------------------------------------------- #

_DEMO = {
    "fiby": dict(base_in=620, base_out=410, wins=["Gold swing model beat buy-and-hold on the paper track", "Leverage Lab ruin odds under 2% this week"],
                 losses=["Spot ML side-trade model flat for 5 days"], needs=["Review Leverage Lab demo results before Friday"]),
    "betting": dict(base_in=340, base_out=365, wins=["Model hit rate 54% over 120 picks"],
                    losses=["Two weekend accas lost on late goals", "Tracker missed Tuesday's results import"], needs=["Decide whether to pause the corners model"]),
    "webly": dict(base_in=480, base_out=120, wins=["New client site went live", "Two demo sites sent to leads"],
                  losses=["One lead went quiet after proposal"], needs=["Approve the bakery site design", "Send invoice to client #3"]),
    "fiverr": dict(base_in=260, base_out=55, wins=["5-star review on logo order"], losses=[], needs=["Reply to 2 buyer messages"]),
    "stale": "betting",
}


def demo_business(biz, now):
    cfg = _DEMO[biz.id]
    rng = random.Random(biz.id)
    today = now.date()
    daily = []
    for i in range(MAX_DAYS - 1, -1, -1):
        d = today - timedelta(days=i)
        mi = round(cfg["base_in"] / 7 * rng.uniform(0.3, 1.8), 2)
        mo = round(cfg["base_out"] / 7 * rng.uniform(0.4, 1.6), 2)
        daily.append({"date": d.isoformat(), "money_in": mi, "money_out": mo})
    this = {"money_in": round(sum(r["money_in"] for r in daily[-7:]), 2), "money_out": round(sum(r["money_out"] for r in daily[-7:]), 2),
            "wins": len(cfg["wins"]) + 3, "losses": len(cfg["losses"]) + 1}
    last = {"money_in": round(sum(r["money_in"] for r in daily[:7]), 2), "money_out": round(sum(r["money_out"] for r in daily[:7]), 2),
            "wins": len(cfg["wins"]) + 1, "losses": len(cfg["losses"]) + 2}
    as_of = now - (timedelta(hours=52) if biz.id == _DEMO["stale"] else timedelta(minutes=rng.randint(4, 50)))
    raw = {"as_of": as_of.isoformat(), "currency": "GBP", "this_week": this, "last_week": last, "daily": daily,
           "wins": cfg["wins"], "losses": cfg["losses"], "needs_owner": cfg["needs"]}
    data = clean_feed(raw, now)
    out = _empty(biz, DEMO, "Sample data for preview, not real numbers")
    out.update({k: v for k, v in data.items() if k != "links"})
    age = now - as_of
    out["age_hours"] = round(age.total_seconds() / 3600, 1)
    if age > stale_after():
        out["status"], out["reason"] = STALE, f"Last update {_ago(age)} (sample)"
    return out
