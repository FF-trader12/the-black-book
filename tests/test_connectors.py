"""Built-in business connectors: FIBY proof chain, Betting paper log, real-money ledger."""
import json
from datetime import datetime, timezone

import pytest

from paragi import connectors, sources
from paragi.config import BY_ID

NOW = datetime(2026, 12, 8, 18, 0, tzinfo=timezone.utc)


class Resp:
    def __init__(self, payload=None, text=None, status=200):
        self.payload, self.text, self.status = payload, text, status

    def raise_for_status(self):
        if self.status >= 400:
            raise RuntimeError("bad status")

    def json(self):
        return self.payload


@pytest.fixture(autouse=True)
def clean(monkeypatch):
    for k in ("FIBY_FEED_URL", "BETTING_FEED_URL", "WEBLY_FEED_URL", "FIVERR_FEED_URL", "PARAGI_DEMO",
              "GITHUB_TOKEN", "HQ_GITHUB_TOKEN", "FIBY_PROOF_URL"):
        monkeypatch.delenv(k, raising=False)
    sources.clear_cache()
    yield
    sources.clear_cache()


def entry(seq, rec):
    return {"seq": seq, "prev_hash": "0" * 64, "record_json": json.dumps(rec), "entry_hash": "x"}


def swing(ref, closed, r, outcome, **extra):
    return {"kind": "swing", "ref": ref, "market": "Gold", "symbol": "XAUUSD", "side": "BUY", "closed_at": closed,
            "result_r": r, "outcome": outcome, **extra}


PROOF = [
    entry(1, swing("swing:1", "2026-12-07T10:00:00Z", 2.0, "win")),
    entry(2, swing("swing:2", "2026-12-06T10:00:00Z", -1.0, "loss")),
    entry(3, swing("swing:3", "2026-11-28T10:00:00Z", 1.5, "win")),          # last week
    entry(4, swing("swing:4", "2026-10-01T10:00:00Z", 9.0, "win")),          # too old to count
    entry(5, {"kind": "spot_close", "ref": "spot:a:1", "bot": "a", "coin": "BTC", "closed_at": "2026-12-08T09:00:00Z"}),
    entry(6, {"kind": "apex_fill", "ref": "apex:x:1", "coin": "SOL", "side": "BUY", "closed_at": "2026-12-08T09:00:00Z"}),
    entry(7, swing("swing:2", "2026-12-06T10:00:00Z", -0.5, "loss")),        # a later revision replaces swing:2
]


def proof_getter(calls):
    def get(url, headers=None, params=None, timeout=None):
        calls.append((url, dict(headers or {}), dict(params or {})))
        assert url == "https://fibytrades.com/proof/chain.json"
        start, limit = params["from"], params["limit"]
        rows = [e for e in PROOF if e["seq"] >= start][:limit]
        return Resp({"head_seq": len(PROOF), "entries": rows, "next": None})
    return get


def test_fiby_reads_public_proof_chain_as_paper(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")
    calls = []
    b = sources.load_business(BY_ID["fiby"], NOW, proof_getter(calls))
    assert b["status"] == "live"
    p = b["paper"]
    assert p["unit"] == "R"
    assert p["this_week"] == {"pnl": 1.5, "trades": 2, "wins": 1, "losses": 1}
    assert p["last_week"]["pnl"] == 1.5 and p["last_week"]["trades"] == 1
    # Paper results never become money.
    assert b["this_week"]["money_in"] is None and b["this_week"]["net"] is None
    assert b["this_week"]["wins"] == 1 and b["this_week"]["losses"] == 1
    assert any("Swing trades (paper)" in w and "+1.50R" in w for w in b["wins"])
    assert any("Spot bots (paper): 1" in w for w in b["wins"])
    assert b["reason"] == "Paper results only, no real money tracked yet"
    assert b["sources"][0]["kind"] == "paper"
    # Read-only GETs, and no GitHub token is ever sent to fibytrades.com.
    assert all("Authorization" not in h for _, h, _ in calls)
    assert len(p["daily"]) == 14


def test_fiby_paper_not_in_totals(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")
    s = sources.summary(NOW, use_cache=False, getter=proof_getter([]))
    assert s["totals"]["counted"] == []
    assert s["totals"]["this_week"]["net"] is None


def test_fiby_proof_down_is_an_error_not_a_guess(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")

    def boom(*a, **k):
        raise ConnectionError("down")
    b = sources.load_business(BY_ID["fiby"], NOW, boom)
    assert b["status"] == "error"
    assert "fibytrades.com proof chain" in b["reason"]
    assert b["paper"] is None


def test_fiby_proof_http_url_refused(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")
    monkeypatch.setenv("FIBY_PROOF_URL", "http://fibytrades.com/proof/chain.json")
    b = sources.load_business(BY_ID["fiby"], NOW, lambda *a, **k: pytest.fail("must not fetch"))
    assert b["status"] == "missing"


BETS = """date,meeting,time,horse,bet_type,stake,logged_price,sp,result,pnl,method,notes
2026-12-07,Exeter,12:37,A,win,1,10/3,3/1,won,3.00,R1,
2026-12-07,Exeter,13:07,B,win,1,5/6,9/2,lost,-1.00,R1,
2026-12-08,Kempton,14:30,C,win,1,5/4,13/8,pending,,R1,
2026-11-30,Mixed,,Lucky 15,lucky15,15,,,lost,-15.00,L15,
"""


def bets_getter(calls, text=BETS, status=200):
    def get(url, headers=None, params=None, timeout=None):
        calls.append((url, dict(headers or {})))
        return Resp(text=text, status=status)
    return get


def test_betting_reads_paper_log_from_github(monkeypatch):
    monkeypatch.delenv("BETTING_LOG_OFF")
    monkeypatch.setenv("GITHUB_TOKEN", "ghp_test")
    calls = []
    b = sources.load_business(BY_ID["betting"], NOW, bets_getter(calls))
    url, headers = calls[0]
    assert url == "https://api.github.com/repos/FF-trader12/fiby-betting/contents/horse-racing/paper_bets.csv"
    assert headers["Authorization"] == "Bearer ghp_test"
    p = b["paper"]
    assert p["unit"] == "GBP"
    assert p["this_week"] == {"pnl": 2.0, "trades": 2, "wins": 1, "losses": 1}    # the pending bet is not counted
    assert p["last_week"]["pnl"] == -15.0
    assert b["this_week"]["net"] is None
    assert b["status"] == "live"           # newest settled bet was yesterday


def test_betting_old_log_is_stale_and_flagged(monkeypatch):
    monkeypatch.delenv("BETTING_LOG_OFF")
    monkeypatch.setenv("GITHUB_TOKEN", "ghp_test")
    old = "date,result,pnl\n2026-11-23,lost,-1.00\n"
    b = sources.load_business(BY_ID["betting"], NOW, bets_getter([], old))
    assert b["status"] == "stale"
    assert "last update" in b["reason"]
    assert any("last updated 23 Nov" in n for n in b["needs_owner"])


def test_betting_without_token_says_what_is_needed(monkeypatch):
    monkeypatch.delenv("BETTING_LOG_OFF")
    b = sources.load_business(BY_ID["betting"], NOW, lambda *a, **k: pytest.fail("must not fetch"))
    assert b["status"] == "error"
    assert "GITHUB_TOKEN" in b["reason"]


def test_betting_token_without_access_is_an_error(monkeypatch):
    monkeypatch.delenv("BETTING_LOG_OFF")
    monkeypatch.setenv("GITHUB_TOKEN", "ghp_test")
    b = sources.load_business(BY_ID["betting"], NOW, bets_getter([], "", status=404))
    assert b["status"] == "error"


LEDGER = """date,business,money_in,money_out,note
2026-12-08,fiverr,85.00,,Logo order
2026-12-05,fiverr,,12.50,Fiverr fee
2026-11-29,fiverr,40,,Old order
2026-12-07,webly,349,20,Starter site + hosting
2026-12-07,unknown,5,,ignored business
"""


def test_ledger_gives_real_money_and_totals(monkeypatch):
    monkeypatch.setenv("PARAGI_LEDGER_URL", "https://api.github.com/repos/FF-trader12/paragi-ledger/contents/money.csv")
    monkeypatch.setenv("GITHUB_TOKEN", "ghp_test")
    calls = []
    s = sources.summary(NOW, use_cache=False, getter=bets_getter(calls, LEDGER))
    fv = next(b for b in s["businesses"] if b["id"] == "fiverr")
    assert fv["status"] == "live"
    assert fv["this_week"] == {"money_in": 85.0, "money_out": 12.5, "net": 72.5, "wins": None, "losses": None}
    assert fv["last_week"]["money_in"] == 40.0
    assert fv["paper"] is None
    wb = next(b for b in s["businesses"] if b["id"] == "webly")
    assert wb["this_week"]["net"] == 329.0
    assert set(s["totals"]["counted"]) == {"fiverr", "webly"}
    assert s["totals"]["this_week"]["net"] == 401.5
    assert calls[0][1]["Authorization"] == "Bearer ghp_test"


def test_ledger_with_no_new_rows_goes_stale(monkeypatch):
    monkeypatch.setenv("PARAGI_LEDGER_URL", "https://example.com/money.csv")
    monkeypatch.setenv("GITHUB_TOKEN", "ghp_test")
    calls = []
    old = "date,business,money_in,money_out\n2026-11-20,fiverr,10,0\n"
    b = sources.load_business(BY_ID["fiverr"], NOW, bets_getter(calls, old))
    assert b["status"] == "stale"
    # The GitHub token only ever goes to GitHub.
    assert "Authorization" not in calls[0][1]


def test_ledger_and_paper_combine_for_fiby(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")
    monkeypatch.setenv("PARAGI_LEDGER_URL", "https://example.com/money.csv")
    proof = proof_getter([])

    def get(url, headers=None, params=None, timeout=None):
        if url.endswith("money.csv"):
            return Resp(text="date,business,money_in,money_out\n2026-12-08,fiby,0,9.99\n")
        return proof(url, headers, params, timeout)
    b = sources.load_business(BY_ID["fiby"], NOW, get)
    assert b["this_week"]["money_out"] == 9.99 and b["this_week"]["net"] == -9.99
    assert b["paper"]["this_week"]["pnl"] == 1.5
    assert {s["kind"] for s in b["sources"]} == {"paper", "real"}


def test_feed_url_still_wins_over_connectors(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")
    monkeypatch.setenv("FIBY_FEED_URL", "https://example.com/feed")
    payload = {"as_of": NOW.isoformat(), "this_week": {"money_in": 1, "money_out": 0},
               "paper": {"unit": "R", "this_week": {"pnl": 0.5, "trades": 1}}, "balance": 99999}
    b = sources.load_business(BY_ID["fiby"], NOW, lambda *a, **k: Resp(payload))
    assert b["this_week"]["net"] == 1
    assert b["paper"]["this_week"]["pnl"] == 0.5
    assert "99999" not in json.dumps(b)


def test_feed_paper_with_bad_unit_dropped():
    assert sources.clean_feed({"paper": {"unit": "BTC"}})["paper"] is None


def test_connector_results_are_cached(monkeypatch):
    monkeypatch.delenv("FIBY_PROOF_OFF")
    calls = []
    g = proof_getter(calls)
    sources.load_business(BY_ID["fiby"], NOW, g)
    n = len(calls)
    sources.load_business(BY_ID["fiby"], NOW, g)
    assert len(calls) == n
