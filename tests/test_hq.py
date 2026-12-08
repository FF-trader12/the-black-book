import json
import re
from datetime import datetime, timezone
from pathlib import Path

import pytest
import requests

import paragi_hq
from paragi import create_app
from paragi_hq import brain, github_live

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(autouse=True)
def env(monkeypatch):
    for k in ("HQ_GITHUB_TOKEN", "GITHUB_TOKEN", "HQ_GITHUB_FIXTURE", "HQ_MAP_JSON", "PARAGI_DEMO"):
        monkeypatch.delenv(k, raising=False)
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "correct horse")
    github_live._cache.update(at=0.0, data=None)


@pytest.fixture
def app():
    a = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    paragi_hq.init_app(a)
    return a


@pytest.fixture
def client(app):
    return app.test_client()


@pytest.fixture
def admin(client):
    with client.session_transaction() as s:
        s["admin"] = True
    return client


def test_logged_out_page_is_the_login_gate_with_no_project_data(client):
    r = client.get("/hq/")
    html = r.get_data(as_text=True)
    assert r.status_code == 200
    assert 'id="gate"' in html and 'name="csrf"' in html and 'name="from" value="hq"' in html
    assert "data-api" not in html
    for secret in ("Racing Desk", "Memcoin", "fibytrades", "artifact/"):
        assert secret not in html


def test_gate_shows_login_errors(client):
    assert "isn&#39;t right" in client.get("/hq/?err=1").get_data(as_text=True)
    assert "Too many tries" in client.get("/hq/?err=locked").get_data(as_text=True)


def test_full_login_lands_on_hq(client):
    html = client.get("/hq/").get_data(as_text=True)
    token = re.search(r'name="csrf" value="([^"]+)"', html).group(1)
    r = client.post("/login", data={"username": "boss", "password": "correct horse", "csrf": token, "from": "hq"})
    assert r.status_code == 302 and r.headers["Location"].endswith("/hq/")
    assert 'id="gate"' not in client.get("/hq/").get_data(as_text=True)


def test_apis_need_login(client):
    for path in ("/hq/api/map", "/hq/api/github"):
        r = client.get(path)
        assert r.status_code == 401 and r.get_json() == {"error": "login required"}
    assert client.post("/hq/api/ask", json={"q": "hi"}).status_code == 401


def test_page_when_logged_in(admin):
    r = admin.get("/hq/")
    html = r.get_data(as_text=True)
    assert r.status_code == 200 and 'id="gate"' not in html and 'data-api="/hq/api/map"' in html
    assert r.headers["Cache-Control"] == "no-store"
    assert "frame-ancestors 'none'" in r.headers["Content-Security-Policy"]


def test_template_fits_the_strict_csp(app):
    # script-src/style-src 'self': no inline scripts, no inline styles.
    src = (ROOT / "paragi_hq/templates/hq.html").read_text()
    assert not re.search(r"<script(?![^>]*\bsrc=)[^>]*>", src)
    assert "<style" not in src and "style=" not in src
    js = (ROOT / "paragi_hq/static/hq.js").read_text()
    assert "fonts.googleapis" not in js and "cdn." not in (ROOT / "paragi_hq/static/hq.css").read_text()


def test_static_assets_served(admin):
    for f in ("hq.js", "hq.css", "fonts/inter-latin-400-normal.woff2"):
        assert admin.get(f"/hq/static/{f}").status_code == 200


def test_map_data_is_complete_and_consistent(admin):
    d = admin.get("/hq/api/map").get_json()
    dist = {x["id"] for x in d["districts"]}
    assert {"hq", "fiby", "studio", "webly", "fiverr", "betting"} <= dist
    ids = [p["id"] for p in d["projects"]]
    assert len(ids) == len(set(ids)) >= 15
    kids = [k["id"] for p in d["projects"] for k in p["children"]]
    assert len(kids) == len(set(kids)) > 100
    for p in d["projects"]:
        assert p["district"] in dist and p["status"] in {"needs", "run", "build", "idle"}
        for k in p["children"]:
            assert k["kind"] in {"engine", "schedule", "thread", "idea", "agent", "update", "skill", "link"}
            assert not k.get("url") or k["url"].startswith("https://")
    for dd in d["districts"]:
        assert dd["lead"] in ids
    for f in d["feeds"]:
        assert f["from"] in ids and f["to"] in ids
    studio = next(p for p in d["projects"] if p["id"] == "studio")
    assert studio["claude"].startswith("https://claude.ai/code/project/")
    assert sum(k["kind"] == "thread" for k in studio["children"]) == 28
    assert d["brain"] == {"connected": False, "rate_limit_per_hour": 40}


def test_stale_snapshot_is_flagged():
    data = {"snapshot": "2026-11-28T23:45:00Z"}
    assert paragi_hq.with_freshness(dict(data), datetime(2026, 11, 29, 12, tzinfo=timezone.utc))["stale"] is False
    out = paragi_hq.with_freshness(dict(data), datetime(2026, 12, 2, 12, tzinfo=timezone.utc))
    assert out["stale"] is True and out["age_hours"] > 48


def test_demo_mode_hides_money_and_scores(admin, monkeypatch):
    d = admin.get("/hq/api/map?demo=1").get_json()
    blob = json.dumps(d, ensure_ascii=False)
    assert d["demo"] is True
    assert not re.search(r"£\s?\d|\d\s?%|\bPF \d|\d SOL", blob)
    assert "Racing Desk" in blob  # names stay, figures go
    monkeypatch.setenv("PARAGI_DEMO", "1")
    assert admin.get("/hq/api/map").get_json()["demo"] is True


def test_scrub_keeps_sentences_readable():
    assert paragi_hq.scrub("+£3 on £2. Fall −5.1%, PF 1.64, −0.26 SOL") == "••• on •••. Fall •••, •••, •••"


def test_ask_is_a_clear_placeholder(admin):
    j = admin.post("/hq/api/ask", json={"q": "how is FIBY doing?"}).get_json()
    assert j["connected"] is False and "isn't connected" in j["answer"]
    assert brain.ENABLED is False


def test_map_json_can_be_swapped_without_a_deploy(admin, tmp_path, monkeypatch):
    src = json.loads((ROOT / "paragi_hq/data/map.json").read_text())
    src["snapshot"] = "2026-12-02T09:00:00Z"
    f = tmp_path / "m.json"
    f.write_text(json.dumps(src))
    monkeypatch.setenv("HQ_MAP_JSON", str(f))
    assert admin.get("/hq/api/map").get_json()["snapshot"] == "2026-12-02T09:00:00Z"


class FakeResp:
    def __init__(self, data):
        self.data = data

    def raise_for_status(self):
        pass

    def json(self):
        return self.data


def fake_github(calls):
    def get(url, headers=None, params=None, timeout=None):
        calls.append((url, headers))
        if url.endswith("/repos") or url.endswith("/user/repos"):
            return FakeResp([{"name": "Fiby", "full_name": "FF-trader12/Fiby", "html_url": "https://github.com/FF-trader12/Fiby", "private": True,
                              "pushed_at": "2026-12-02T10:00:00Z", "description": "site", "language": "Python"}])
        if url.endswith("/pulls"):
            return FakeResp([{"number": 7, "title": "Add page", "html_url": "https://github.com/x/pull/7", "draft": False, "updated_at": "2026-12-02T10:00:00Z"}])
        return FakeResp([{"sha": "abcdef1234", "html_url": "https://github.com/x/commit/abc", "commit": {"message": "Fix\n\nbody", "committer": {"date": "2026-12-02T09:00:00Z"}}}])
    return get


def test_github_layer_maps_repos_and_never_leaks_the_token(admin, monkeypatch):
    calls = []
    monkeypatch.setattr(github_live.requests, "get", fake_github(calls))
    monkeypatch.setenv("GITHUB_TOKEN", "ghp_supersecret")
    r = admin.get("/hq/api/github")
    j = r.get_json()
    assert j["ok"] and j["authenticated"] and j["repos"][0]["project"] == "site"
    assert j["repos"][0]["pulls"][0]["number"] == 7 and j["repos"][0]["commits"][0] == {
        "sha": "abcdef1", "message": "Fix", "url": "https://github.com/x/commit/abc", "at": "2026-12-02T09:00:00Z"}
    assert "ghp_supersecret" not in r.get_data(as_text=True)
    assert calls[0][1]["Authorization"] == "Bearer ghp_supersecret"
    n = len(calls)
    admin.get("/hq/api/github")
    assert len(calls) == n  # cached


def test_github_down_is_reported_not_guessed(admin, monkeypatch):
    def boom(*a, **k):
        raise requests.ConnectionError("nope")
    monkeypatch.setattr(github_live.requests, "get", boom)
    j = admin.get("/hq/api/github").get_json()
    assert j["ok"] is False and j["repos"] == [] and "unreachable" in j["error"]


def test_hq_registered_in_the_real_app():
    import app as entry
    assert "hq" in entry.app.blueprints


def test_logged_in_page_is_the_new_map_and_classic_is_kept(admin):
    html = admin.get("/hq/").get_data(as_text=True)
    assert "lab/galaxy.js" in html and "lab/hqlab.js" in html and 'id="pg-intro"' in html
    assert "hq.js" in admin.get("/hq/?classic=1").get_data(as_text=True)


def test_sign_in_page_has_no_project_data_scripts(client):
    html = client.get("/hq/").get_data(as_text=True)
    assert "lab/gate.js" in html and "hqlab.js" not in html and "data-api" not in html


def test_new_templates_fit_the_strict_csp():
    for name in ("hq_lab.html", "hq_gate.html", "hq_palace.html"):
        src = (ROOT / "paragi_hq/templates" / name).read_text()
        assert not re.search(r"<script(?![^>]*\bsrc=)[^>]*>", src), name
        assert "<style" not in src and "style=" not in src, name
    for f in ("galaxy.js", "hqlab.js", "gate.js", "lab.css"):
        txt = (ROOT / "paragi_hq/static/lab" / f).read_text()
        assert "googleapis" not in txt and "cdn." not in txt, f


def test_lock_signs_out_and_shows_the_standby_screen(admin):
    html = admin.get("/hq/").get_data(as_text=True)
    assert 'aria-label="Lock HQ"' in html and 'aria-label="Sign out"' in html
    token = re.search(r'name="csrf" value="([^"]+)"', html).group(1)
    r = admin.post("/logout", data={"csrf": token, "from": "lock"})
    assert r.status_code == 302 and r.headers["Location"].endswith("/hq/?standby=1")
    assert admin.get("/hq/api/map").status_code == 401
    page = admin.get("/hq/?standby=1").get_data(as_text=True)
    assert 'id="pg-standby"' in page and 'id="gate"' in page and "data-api" not in page


def test_home_page_is_hq_after_login(admin):
    r = admin.get("/")
    assert r.status_code == 302 and r.headers["Location"].endswith("/hq/")


def test_palace_walkthrough_is_admin_only_and_self_hosted(app):
    assert "palace/palace.js" not in app.test_client().get("/hq/?view=palace").get_data(as_text=True)
    admin = app.test_client()
    with admin.session_transaction() as s:
        s["admin"] = True
    html = admin.get("/hq/?view=palace").get_data(as_text=True)
    assert "palace/palace.js" in html and 'id="pl-gl"' in html and 'aria-label="Lock HQ"' in html
    assert "?view=palace" in admin.get("/hq/").get_data(as_text=True)
    assert admin.get("/hq/static/palace/palace.js").status_code == 200
    for f in ("palace.js", "palace.css"):
        txt = (ROOT / "paragi_hq/static/palace" / f).read_text()
        assert "googleapis" not in txt and "cdn." not in txt and "unpkg" not in txt, f


# ---------------------------------------------------------------- live markets (free, keyless, read-only)
from paragi_hq import markets  # noqa: E402

KRAKEN_TICKER = {"error": [], "result": {
    "XXBTZUSD": {"c": ["97000.5", "0.1"], "o": "95000.0"}, "XETHZUSD": {"c": ["3500.0", "1"], "o": "3600.0"},
    "SOLUSD": {"c": ["210.25", "3"], "o": "200.0"}, "PAXGUSD": {"c": ["3755.0", "1"], "o": "3750.0"}}}
FX = {"amount": 1.0, "base": "GBP", "start_date": "2026-11-27", "end_date": "2026-12-07",
      "rates": {"2026-12-04": {"EUR": 1.19, "USD": 1.29}, "2026-12-07": {"EUR": 1.1952, "USD": 1.2986}}}


def fake_get(url, params=None):
    if url.endswith("/Ticker"):
        return KRAKEN_TICKER
    if url.endswith("/OHLC"):
        key = {"XBTUSD": "XXBTZUSD", "ETHUSD": "XETHZUSD"}.get(params["pair"], params["pair"])
        return {"error": [], "result": {key: [[1765000000 + i * 3600, "1", "2", "0.5", str(1 + i / 10), "1", "1", 1] for i in range(80)], "last": 1}}
    if "gold-api" in url:
        return {"price": 3760.33 if url.endswith("XAU") else 47.1, "updatedAt": "2026-12-07T13:23:20Z"}
    if "frankfurter" in url:
        return FX
    raise AssertionError(url)


@pytest.fixture
def fake_markets(monkeypatch):
    markets.clear_cache()
    monkeypatch.setattr(markets, "_get", fake_get)
    yield
    markets.clear_cache()


def test_markets_needs_login(client):
    assert client.get("/hq/api/markets").status_code == 401


def test_markets_quotes_are_real_and_sourced(admin, fake_markets):
    j = admin.get("/hq/api/markets").get_json()
    q = {x["sym"]: x for x in j["quotes"]}
    assert q["BTC"]["price"] == 97000.5 and q["BTC"]["change_pct"] == round((97000.5 - 95000) / 95000 * 100, 2)
    assert q["BTC"]["source"] == "Kraken" and q["XAU"]["source"] == "gold-api.com"
    assert q["XAU"]["change_pct"] is None  # gold-api gives no daily change, so none is invented
    assert q["GBPUSD"]["price"] == 1.2986 and q["GBPUSD"]["change_pct"] == round((1.2986 - 1.29) / 1.29 * 100, 2)
    assert "charts" not in j and "Not financial advice" in j["note"]


def test_markets_charts_have_real_candles(admin, fake_markets):
    j = admin.get("/hq/api/markets?charts=1").get_json()
    btc4h = next(c for c in j["charts"] if c["sym"] == "BTC" and c["label"] == "4H")
    assert len(btc4h["candles"]) == markets.MAX_CANDLES and btc4h["candles"][-1][4] == 1 + 79 / 10


def test_markets_failure_is_marked_not_guessed(admin, monkeypatch, fake_markets):
    admin.get("/hq/api/markets")  # one good fetch
    def broken(url, params=None):
        if "kraken" in url:
            raise requests.ConnectionError("down")
        return fake_get(url, params)
    monkeypatch.setattr(markets, "_get", broken)
    markets._cache["quotes_at"] = 0.0  # force a refresh
    j = admin.get("/hq/api/markets").get_json()
    btc = next(x for x in j["quotes"] if x["sym"] == "BTC")
    assert btc["stale"] is True and "Kraken" in j["errors"]


def test_markets_nothing_when_all_sources_fail(admin, monkeypatch):
    markets.clear_cache()
    def down(url, params=None):
        raise requests.ConnectionError("down")
    monkeypatch.setattr(markets, "_get", down)
    j = admin.get("/hq/api/markets?charts=1").get_json()
    assert j["ok"] is False and j["quotes"] == [] and j["charts"] == []
    markets.clear_cache()


# ---------------------------------------------------------------- live map from a URL, with a safe fallback
def test_map_url_used_and_falls_back(admin, monkeypatch):
    good = json.loads((ROOT / "paragi_hq/data/map.json").read_text())
    good["snapshot"] = "2026-12-08T09:00:00Z"

    class R:
        def __init__(self, data): self.data = data
        def raise_for_status(self): pass
        def json(self): return self.data
    calls = []
    monkeypatch.setenv("HQ_MAP_URL", "https://example.com/map.json")
    monkeypatch.setattr(paragi_hq.requests, "get", lambda url, **kw: calls.append(url) or R(good))
    paragi_hq._map_cache.update(at=0.0, data=None, url=None)
    j = admin.get("/hq/api/map").get_json()
    assert j["snapshot"] == "2026-12-08T09:00:00Z" and calls == ["https://example.com/map.json"]

    def boom(url, **kw):
        raise requests.ConnectionError("down")
    monkeypatch.setattr(paragi_hq.requests, "get", boom)
    paragi_hq._map_cache["at"] = 0.0
    j = admin.get("/hq/api/map").get_json()
    assert j["snapshot"] == "2026-12-08T09:00:00Z" and "last good" in j["source_error"]
    paragi_hq._map_cache.update(at=0.0, data=None, url=None)


# ---------------------------------------------------------------- money deck opens from inside HQ
def test_money_deck_from_hq(admin):
    html = admin.get("/hq/").get_data(as_text=True)
    assert 'data-money="/money"' in html and 'data-summary="/api/summary"' in html and 'data-ho="money"' in html
    deck = admin.get("/money")
    assert deck.status_code == 200 and "Command deck" in deck.get_data(as_text=True) and 'id="markets"' in deck.get_data(as_text=True)
    assert admin.get("/").headers["Location"].endswith("/hq/")  # login still lands on HQ


def test_money_deck_needs_login(client):
    assert client.get("/money").status_code == 302


def test_phone_menu_has_lock_and_sign_out(admin):
    for path in ("/hq/", "/hq/?view=palace"):
        html = admin.get(path).get_data(as_text=True)
        menu = html.split('id="ho-menu"' if path == "/hq/" else 'id="pl-menu"')[1].split("</nav>")[0]
        assert 'value="lock"' in menu and "Sign out" in menu
