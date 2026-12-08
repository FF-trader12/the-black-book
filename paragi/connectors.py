"""Built-in, read-only connectors for businesses that have no <BIZ>_FEED_URL yet.

Each connector turns a source the business already has into the dashboard's feed shape. All of them:
  * only make GET requests, to free sources, and never write anywhere;
  * keep only closed / settled results (no open trades, levels, balances, quantities or prices);
  * say when their numbers are from, so old data shows as stale;
  * keep PAPER results apart from REAL money: paper P&L never goes into money in/out or the Paragi totals.

Sources (all optional, each can be switched off):
  FIBY     fibytrades.com/proof/chain.json - the public, hash-chained record of CLOSED paper trades (swing trades carry a
           result in R). Env FIBY_PROOF_URL to point elsewhere, FIBY_PROOF_OFF=1 to switch off.
  Betting  horse-racing/paper_bets.csv in the private FF-trader12/fiby-betting repo, read with the read-only GITHUB_TOKEN.
           Paper bets in £ (paper stakes, not real money). Env BETTING_LOG_REPO, BETTING_LOG_PATH, BETTING_LOG_OFF=1.
  Any      PARAGI_LEDGER_URL: a CSV of REAL money (date,business,money_in,money_out,note), e.g. a file in a private GitHub
           repo. The owner (or a business's own Claude task) adds a row per sale or cost. Fiverr and Webly have no free
           API for earnings, so this is how their real money gets in.
"""

import csv
import io
import json
import os
import threading
import time
from datetime import date, datetime, time as dtime, timedelta, timezone
from urllib.parse import urlparse

import requests

TIMEOUT = 6
CACHE_SECONDS = 300
GITHUB_API = "https://api.github.com"
FIBY_PROOF_DEFAULT = "https://fibytrades.com/proof/chain.json"
BETTING_REPO_DEFAULT = "FF-trader12/fiby-betting"
BETTING_PATH_DEFAULT = "horse-racing/paper_bets.csv"
PROOF_PAGE = 1000          # fibytrades.com serves at most 1000 entries per call
MAX_ROWS = 5000            # ledger / bet-log rows read at most
LEDGER_STALE_DAYS = 8      # a ledger with no new row for this long is shown as stale
UA = "paragi-dashboard/1.1"

_cache = {}
_lock = threading.Lock()


def _off(name):
    return os.getenv(name, "").strip().lower() in ("1", "true", "yes", "on")


def _github_token():
    return (os.getenv("HQ_GITHUB_TOKEN") or os.getenv("GITHUB_TOKEN") or "").strip()


def _is_github(url):
    host = (urlparse(url).hostname or "").lower()
    return host in ("api.github.com", "raw.githubusercontent.com")


def _https(url):
    url = (url or "").strip()
    p = urlparse(url)
    return url if p.scheme == "https" and p.netloc else ""


def _get(url, getter, accept="application/json", params=None):
    headers = {"Accept": accept, "User-Agent": UA}
    token = _github_token()
    # The GitHub token only ever goes to GitHub itself.
    if token and _is_github(url):
        headers["Authorization"] = f"Bearer {token}"
        headers["X-GitHub-Api-Version"] = "2022-11-28"
    resp = (getter or requests.get)(url, headers=headers, params=params or {}, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp


def _cached(key, fn, now_s=None):
    now_s = now_s if now_s is not None else time.time()
    with _lock:
        hit = _cache.get(key)
        if hit and now_s - hit[0] < CACHE_SECONDS:
            return hit[1]
    value = fn()
    with _lock:
        _cache[key] = (now_s, value)
    return value


def clear_cache():
    with _lock:
        _cache.clear()


# --------------------------------------------------------------------------- #
# Shared helpers
# --------------------------------------------------------------------------- #

def _num(v):
    try:
        f = float(str(v).replace("£", "").replace(",", "").strip())
    except (TypeError, ValueError):
        return None
    return f if f == f and f not in (float("inf"), float("-inf")) else None


def _day(v):
    try:
        return date.fromisoformat(str(v).strip()[:10])
    except ValueError:
        return None


def _parse_time(v):
    if not isinstance(v, str):
        return None
    try:
        t = datetime.fromisoformat(v.replace("Z", "+00:00"))
    except ValueError:
        return None
    return t if t.tzinfo else t.replace(tzinfo=timezone.utc)


def _windows(today):
    """Rolling weeks, the same as the rest of the deck: this week = the last 7 days including today."""
    this_start = today - timedelta(days=6)
    last_start = today - timedelta(days=13)
    return this_start, last_start


def _which_week(d, today):
    this_start, last_start = _windows(today)
    if this_start <= d <= today:
        return "this_week"
    if last_start <= d < this_start:
        return "last_week"
    return None


def _end_of_day(d):
    return datetime.combine(d, dtime(23, 59), tzinfo=timezone.utc)


def _signed(v, unit):
    if unit == "GBP":
        return f"{'+' if v >= 0 else '-'}£{abs(v):,.2f}"
    return f"{v:+.2f}{unit}"


def _paper_week():
    return {"pnl": 0.0, "trades": 0, "wins": 0, "losses": 0}


def _paper_daily(rows, today):
    """[(date, pnl)] -> 14 rows of {date, pnl} (days with nothing show 0, because a settled log covers every day it was run)."""
    by = {}
    for d, v in rows:
        by[d] = by.get(d, 0.0) + v
    return [{"date": (today - timedelta(days=i)).isoformat(), "pnl": round(by.get(today - timedelta(days=i), 0.0), 4)}
            for i in range(13, -1, -1)]


# --------------------------------------------------------------------------- #
# FIBY: public proof chain of closed paper trades
# --------------------------------------------------------------------------- #

def _proof_entries(url, getter):
    head = _get(url, getter, params={"from": 1, "limit": 1}).json()
    head_seq = int(head.get("head_seq") or 0)
    if head_seq <= 0:
        return [], head
    start = max(1, head_seq - 2 * PROOF_PAGE + 1)
    entries = []
    while start and start <= head_seq and len(entries) < 2 * PROOF_PAGE:
        page = _get(url, getter, params={"from": start, "limit": PROOF_PAGE}).json()
        entries.extend(page.get("entries") or [])
        start = page.get("next")
    return entries, head


def fiby_proof(now, getter=None):
    if _off("FIBY_PROOF_OFF"):
        return None
    url = _https(os.getenv("FIBY_PROOF_URL", FIBY_PROOF_DEFAULT))
    if not url:
        return None

    def load():
        entries, _ = _proof_entries(url, getter)
        return entries

    entries = _cached(("fiby_proof", url), load)
    today = now.date()
    latest = {}
    for e in entries:
        try:
            rec = json.loads(e.get("record_json") or "{}") if isinstance(e, dict) else {}
        except (TypeError, ValueError):
            continue
        if isinstance(rec, dict) and rec.get("ref"):
            latest[rec["ref"]] = rec          # later revisions of a record replace earlier ones

    weeks = {"this_week": _paper_week(), "last_week": _paper_week()}
    spot = {"this_week": 0, "last_week": 0}
    apex = {"this_week": 0, "last_week": 0}
    daily, newest = [], None
    for rec in latest.values():
        closed = _parse_time(rec.get("closed_at"))
        if not closed:
            continue
        newest = max(newest, closed) if newest else closed
        wk = _which_week(closed.date(), today)
        kind = rec.get("kind")
        if kind == "swing":
            r = _num(rec.get("result_r"))
            if wk and r is not None:
                w = weeks[wk]
                w["pnl"] += r
                w["trades"] += 1
                w["wins"] += rec.get("outcome") == "win"
                w["losses"] += rec.get("outcome") == "loss"
            if r is not None and closed.date() >= today - timedelta(days=13):
                daily.append((closed.date(), r))
        elif kind == "spot_close" and wk:
            spot[wk] += 1
        elif kind == "apex_fill" and wk:
            apex[wk] += 1

    tw, lw = weeks["this_week"], weeks["last_week"]
    wins, losses = [], []
    if tw["trades"]:
        line = f"Swing trades (paper): {tw['trades']} closed this week, {tw['wins']} won, {tw['losses']} lost, {_signed(tw['pnl'], 'R')}"
        (wins if tw["pnl"] > 0 else losses).append(line)
    if spot["this_week"]:
        wins.append(f"Spot bots (paper): {spot['this_week']} closes this week")
    if apex["this_week"]:
        wins.append(f"Leverage Lab APEX (paper): {apex['this_week']} fills this week")
    # The site's proof worker syncs every 5 minutes, so the newest record time is only a lower bound on freshness;
    # the chain was readable just now, so the data is as of now.
    return {
        "source": {"name": "fibytrades.com proof chain", "kind": "paper", "url": "https://fibytrades.com/proof",
                   "note": "Closed paper trades only, from FIBY's public proof page. Results in R (risk units), not pounds."},
        "as_of": now.isoformat(),
        "paper": {"unit": "R", "this_week": _round(tw), "last_week": _round(lw), "daily": _paper_daily(daily, today),
                  "last_closed": newest.isoformat() if newest else None},
        "wins_count": {"this_week": tw["wins"], "last_week": lw["wins"]},
        "losses_count": {"this_week": tw["losses"], "last_week": lw["losses"]},
        "wins": wins, "losses": losses, "needs_owner": [],
        "links": [{"label": "FIBY proof page", "url": "https://fibytrades.com/proof"}],
    }


def _round(w):
    return {**w, "pnl": round(w["pnl"], 4)}


# --------------------------------------------------------------------------- #
# Betting: paper-bet log in the private fiby-betting repo
# --------------------------------------------------------------------------- #

def _github_file(repo, path, getter):
    url = f"{GITHUB_API}/repos/{repo}/contents/{path}"
    return _get(url, getter, accept="application/vnd.github.raw").text


def betting_log(now, getter=None):
    if _off("BETTING_LOG_OFF"):
        return None
    repo = os.getenv("BETTING_LOG_REPO", BETTING_REPO_DEFAULT).strip().strip("/")
    path = os.getenv("BETTING_LOG_PATH", BETTING_PATH_DEFAULT).strip().strip("/")
    if not repo or not path or ".." in path or repo.count("/") != 1:
        return None
    if not _github_token():
        return {"error": "Needs GITHUB_TOKEN with read access to " + repo,
                "source": {"name": f"{repo} paper-bet log", "kind": "paper"}}

    text = _cached(("betting", repo, path), lambda: _github_file(repo, path, getter))
    today = now.date()
    weeks = {"this_week": _paper_week(), "last_week": _paper_week()}
    daily, newest = [], None
    for i, row in enumerate(csv.DictReader(io.StringIO(text))):
        if i >= MAX_ROWS:
            break
        d = _day(row.get("date"))
        pnl = _num(row.get("pnl"))
        result = (row.get("result") or "").strip().lower()
        if not d or pnl is None or result in ("", "pending", "nr", "void"):
            continue                                   # only settled bets count
        newest = max(newest, d) if newest else d
        if d >= today - timedelta(days=13):
            daily.append((d, pnl))
        wk = _which_week(d, today)
        if wk:
            w = weeks[wk]
            w["pnl"] += pnl
            w["trades"] += 1
            w["wins"] += pnl > 0
            w["losses"] += pnl < 0

    tw, lw = weeks["this_week"], weeks["last_week"]
    wins, losses = [], []
    if tw["trades"]:
        line = f"Horse racing (paper): {tw['trades']} bets settled this week, {tw['wins']} won, {_signed(tw['pnl'], 'GBP')} on paper stakes"
        (wins if tw["pnl"] > 0 else losses).append(line)
    needs = []
    if newest and (today - newest).days > 2:
        needs.append(f"Betting paper-bet log in GitHub was last updated {newest.strftime('%-d %b')}")
    return {
        "source": {"name": f"{repo} paper-bet log", "kind": "paper", "url": f"https://github.com/{repo}/blob/main/{path}",
                   "note": "Settled paper bets from the Racing Desk log. Paper stakes, not real money."},
        "as_of": _end_of_day(newest).isoformat() if newest else None,
        "paper": {"unit": "GBP", "this_week": _round(tw), "last_week": _round(lw), "daily": _paper_daily(daily, today),
                  "last_closed": newest.isoformat() if newest else None},
        "wins_count": {"this_week": tw["wins"], "last_week": lw["wins"]},
        "losses_count": {"this_week": tw["losses"], "last_week": lw["losses"]},
        "wins": wins, "losses": losses, "needs_owner": needs, "links": [],
    }


# --------------------------------------------------------------------------- #
# Real-money ledger (any business)
# --------------------------------------------------------------------------- #

def _ledger_rows(getter):
    url = _https(os.getenv("PARAGI_LEDGER_URL", ""))
    if not url:
        return None
    accept = "application/vnd.github.raw" if urlparse(url).hostname == "api.github.com" else "text/csv"
    text = _cached(("ledger", url), lambda: _get(url, getter, accept=accept).text)
    rows = []
    for i, row in enumerate(csv.DictReader(io.StringIO(text))):
        if i >= MAX_ROWS:
            break
        row = {(k or "").strip().lower(): (v or "").strip() for k, v in row.items()}
        d = _day(row.get("date"))
        biz = row.get("business", "").lower()
        if not d or not biz:
            continue
        rows.append({"date": d, "business": biz, "in": _num(row.get("money_in")) or 0.0, "out": _num(row.get("money_out")) or 0.0})
    return rows


def ledger(biz_id, now, getter=None):
    rows = _ledger_rows(getter)
    if rows is None:
        return None
    today = now.date()
    newest_any = max((r["date"] for r in rows), default=None)
    mine = [r for r in rows if r["business"] == biz_id]
    if not mine:
        return None
    weeks = {"this_week": {"money_in": 0.0, "money_out": 0.0}, "last_week": {"money_in": 0.0, "money_out": 0.0}}
    by_day = {}
    for r in mine:
        wk = _which_week(r["date"], today)
        if wk:
            weeks[wk]["money_in"] += r["in"]
            weeks[wk]["money_out"] += r["out"]
        if r["date"] >= today - timedelta(days=13):
            day = by_day.setdefault(r["date"], [0.0, 0.0])
            day[0] += r["in"]
            day[1] += r["out"]
    daily = [{"date": (today - timedelta(days=i)).isoformat(),
              "money_in": round(by_day.get(today - timedelta(days=i), (0.0, 0.0))[0], 2),
              "money_out": round(by_day.get(today - timedelta(days=i), (0.0, 0.0))[1], 2)} for i in range(13, -1, -1)]
    # Freshness comes from the newest row in the whole ledger: if nobody has added anything for a while, every
    # business on it is shown as stale rather than as a quiet week.
    as_of = _end_of_day(newest_any)
    try:
        stale_days = float(os.getenv("PARAGI_LEDGER_STALE_DAYS", LEDGER_STALE_DAYS))
    except ValueError:
        stale_days = LEDGER_STALE_DAYS
    return {
        "source": {"name": "Paragi money ledger", "kind": "real", "note": "Real money in and out, one row per sale or cost."},
        "as_of": as_of.isoformat(),
        "stale_after_hours": stale_days * 24,
        "this_week": {k: round(v, 2) for k, v in weeks["this_week"].items()},
        "last_week": {k: round(v, 2) for k, v in weeks["last_week"].items()},
        "daily": daily,
    }


CONNECTORS = {
    "fiby": (fiby_proof,),
    "betting": (betting_log,),
}


def gather(biz_id, now, getter=None):
    """Run every built-in connector for one business. Returns a list of parts: dicts, or {'error': ..., 'source': ...}."""
    parts = []
    jobs = [lambda f=f: f(now, getter) for f in CONNECTORS.get(biz_id, ())] + [lambda: ledger(biz_id, now, getter)]
    for job in jobs:
        try:
            part = job()
        except Exception as exc:  # noqa: BLE001 - shown on screen as an error, never guessed around
            part = {"error": f"Couldn't read it ({type(exc).__name__})", "source": {"name": _job_name(job), "kind": "?"}}
        if part:
            parts.append(part)
    return parts


def _job_name(job):
    f = (job.__defaults__ or (None,))[0]
    names = {fiby_proof: "fibytrades.com proof chain", betting_log: "fiby-betting paper-bet log"}
    return names.get(f, "Paragi money ledger")
