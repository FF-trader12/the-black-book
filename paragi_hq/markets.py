"""Live market prices for Paragi HQ and the Palace Trading Den. Free sources only, no keys, read-only, server-side.

  * Kraken public API: BTC, ETH, SOL and PAXG (a gold-backed token) prices and candles. No key needed.
  * gold-api.com: spot gold and silver prices. No key needed. It gives no daily change, so none is shown.
  * Frankfurter (European Central Bank reference rates): GBP/USD and GBP/EUR, published once each working day.

Every number carries its source and time. If a source fails, its last good copy is shown marked stale; if there is no
copy, the item is missing. Nothing is made up. These are prices for display only: not financial advice.
"""
import os
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone

import requests

TIMEOUT = 6
QUOTES_TTL = 120  # seconds
CHARTS_TTL = 900
UA = {"User-Agent": "paragi-hq/1.0", "Accept": "application/json"}

KRAKEN = "https://api.kraken.com/0/public"
GOLD_API = "https://api.gold-api.com/price"
FX_API = "https://api.frankfurter.dev/v1"

CRYPTO = [("BTC", "BTC/USD", "XBTUSD"), ("ETH", "ETH/USD", "ETHUSD"), ("SOL", "SOL/USD", "SOLUSD"),
          ("PAXG", "PAXG/USD (gold token)", "PAXGUSD")]
METALS = [("XAU", "Gold", "XAU"), ("XAG", "Silver", "XAG")]
FX = [("GBPUSD", "GBP/USD", "USD"), ("GBPEUR", "GBP/EUR", "EUR")]
# Candle charts for the Trading Den wall: (symbol, Kraken pair, label, minutes)
CHARTS = [(s, pair, lbl, m) for s, _, pair in CRYPTO for (lbl, m) in (("1H", 60), ("4H", 240), ("1D", 1440))]
MAX_CANDLES = 60

_lock = threading.Lock()
_cache = {"quotes": None, "quotes_at": 0.0, "charts": None, "charts_at": 0.0}


def _now():
    return datetime.now(timezone.utc)


def _iso(ts):
    return datetime.fromtimestamp(ts, timezone.utc).isoformat().replace("+00:00", "Z")


def _get(url, params=None):
    r = requests.get(url, params=params or {}, headers=UA, timeout=TIMEOUT)
    r.raise_for_status()
    return r.json()


def _num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return f if f == f and f not in (float("inf"), float("-inf")) else None


def _kraken_result(j):
    if not isinstance(j, dict) or j.get("error"):
        raise ValueError("Kraken error: " + ", ".join(map(str, j.get("error") or []))[:120] if isinstance(j, dict) else "bad reply")
    return j.get("result") or {}


def fetch_crypto():
    res = _kraken_result(_get(KRAKEN + "/Ticker", {"pair": ",".join(p for _, _, p in CRYPTO)}))
    out, now = [], _now().isoformat().replace("+00:00", "Z")
    for sym, label, pair in CRYPTO:
        t = _match(res, pair)
        if not t:
            continue
        last, opened = _num((t.get("c") or [None])[0]), _num(t.get("o"))
        if last is None:
            continue
        chg = round((last - opened) / opened * 100, 2) if opened else None
        out.append({"sym": sym, "label": label, "price": last, "change_pct": chg, "change_basis": "since 00:00 UTC",
                    "currency": "USD", "source": "Kraken", "as_of": now})
    return out


def _match(res, pair):
    """Kraken renames pairs in replies (XBTUSD -> XXBTZUSD). Match on the base and quote letters."""
    if pair in res:
        return res[pair]
    base, quote = pair[:-3], pair[-3:]
    for k, v in res.items():
        if k == "last":
            continue
        kk = k.replace("XXBT", "XBT").replace("XETH", "ETH").replace("ZUSD", "USD")
        if kk == base + quote or (kk.startswith(base) and kk.endswith(quote)):
            return v
    return None


def fetch_metals():
    out = []
    for sym, label, code in METALS:
        j = _get(f"{GOLD_API}/{code}")
        price = _num(j.get("price"))
        if price is None:
            continue
        out.append({"sym": sym, "label": label, "price": price, "change_pct": None, "change_basis": None, "currency": "USD",
                    "source": "gold-api.com", "as_of": j.get("updatedAt") or _now().isoformat().replace("+00:00", "Z")})
    return out


def fetch_fx(today=None):
    today = today or date.today()
    start = today - timedelta(days=10)
    j = _get(f"{FX_API}/{start.isoformat()}..", {"base": "GBP", "symbols": ",".join(c for _, _, c in FX)})
    rates = j.get("rates") or {}
    days = sorted(rates)
    out = []
    for sym, label, code in FX:
        series = [(d, _num(rates[d].get(code))) for d in days if _num(rates[d].get(code)) is not None]
        if not series:
            continue
        last_d, last = series[-1]
        prev = series[-2][1] if len(series) > 1 else None
        out.append({"sym": sym, "label": label, "price": last, "change_pct": round((last - prev) / prev * 100, 2) if prev else None,
                    "change_basis": "vs previous ECB day", "currency": code, "source": "ECB via Frankfurter",
                    "as_of": last_d + "T16:00:00Z", "daily": [[d, v] for d, v in series]})
    return out


def fetch_chart(sym, pair, label, minutes):
    res = _kraken_result(_get(KRAKEN + "/OHLC", {"pair": pair, "interval": minutes}))
    rows = _match(res, pair) or []
    candles = []
    for r in rows[-MAX_CANDLES:]:
        o, h, l, c = (_num(x) for x in r[1:5])
        if None not in (o, h, l, c):
            candles.append([int(r[0]), o, h, l, c])
    return {"sym": sym, "label": label, "minutes": minutes, "source": "Kraken", "candles": candles,
            "as_of": _iso(candles[-1][0] + minutes * 60) if candles else None}


def _run(jobs):
    """Run named jobs in parallel. Returns ({name: result}, {name: error text})."""
    ok, bad = {}, {}
    with ThreadPoolExecutor(max_workers=min(8, len(jobs) or 1)) as ex:
        futs = {name: ex.submit(fn) for name, fn in jobs.items()}
        for name, f in futs.items():
            try:
                ok[name] = f.result()
            except Exception as e:  # network, HTTP or a reply in an odd shape: report it, never guess
                bad[name] = type(e).__name__
    return ok, bad


def _quotes():
    ok, bad = _run({"Kraken": fetch_crypto, "gold-api.com": fetch_metals, "ECB via Frankfurter": fetch_fx})
    old = {q["sym"]: q for q in (_cache["quotes"] or {}).get("items", [])}
    items = []
    for src, fn_items in (("Kraken", CRYPTO), ("gold-api.com", METALS), ("ECB via Frankfurter", FX)):
        if src in ok:
            items.extend(ok[src])
        else:  # keep the last good copy, clearly marked
            items.extend({**old[s], "stale": True} for s, _, _ in fn_items if s in old)
    return {"items": items, "errors": bad}


def _charts():
    ok, bad = _run({f"{s}|{lbl}": (lambda s=s, p=p, lbl=lbl, m=m: fetch_chart(s, p, lbl, m)) for s, p, lbl, m in CHARTS})
    old = {f"{c['sym']}|{c['label']}": c for c in (_cache["charts"] or {}).get("items", [])}
    items = []
    for s, _, lbl, _ in CHARTS:
        k = f"{s}|{lbl}"
        if k in ok and ok[k]["candles"]:
            items.append(ok[k])
        elif k in old:
            items.append({**old[k], "stale": True})
    return {"items": items, "errors": bad}


def snapshot(charts=False, now=None):
    if os.getenv("HQ_MARKETS_OFF", "") == "1":
        return {"ok": False, "off": True, "quotes": [], "charts": [], "error": "Market prices are switched off (HQ_MARKETS_OFF)."}
    now = now or time.time()
    with _lock:
        if _cache["quotes"] is None or now - _cache["quotes_at"] > QUOTES_TTL:
            _cache["quotes"], _cache["quotes_at"] = _quotes(), now
        if charts and (_cache["charts"] is None or now - _cache["charts_at"] > CHARTS_TTL):
            _cache["charts"], _cache["charts_at"] = _charts(), now
        q, c = _cache["quotes"], _cache["charts"] if charts else None
    out = {"ok": bool(q["items"]), "fetched_at": _iso(_cache["quotes_at"]), "quotes": q["items"], "errors": q["errors"],
           "note": "Live prices for display only. Not financial advice.",
           "sources": ["Kraken public API", "gold-api.com", "European Central Bank via Frankfurter"]}
    if charts:
        out["charts"] = c["items"] if c else []
        out["chart_errors"] = c["errors"] if c else {}
    return out


def clear_cache():
    with _lock:
        _cache.update(quotes=None, quotes_at=0.0, charts=None, charts_at=0.0)
