import re
from datetime import datetime, timedelta, timezone

import pytest

from paragi import create_app, sources
from paragi.config import BUSINESSES, BY_ID

NOW = datetime(2026, 12, 2, 12, 0, tzinfo=timezone.utc)
ENV_KEYS = ["ADMIN_USERNAME", "ADMIN_PASSWORD", "ADMIN_PASSWORD_HASH", "PARAGI_DEMO", "PARAGI_STALE_HOURS"] + [
    f"{b.env}_{k}" for b in BUSINESSES for k in ("FEED_URL", "FEED_TOKEN", "LINKS")
]


@pytest.fixture(autouse=True)
def clean_env(monkeypatch):
    for k in ENV_KEYS:
        monkeypatch.delenv(k, raising=False)
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    sources.clear_cache()
    yield
    sources.clear_cache()


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "correct horse")
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    return app.test_client()


def csrf(client, path="/login"):
    html = client.get(path).get_data(as_text=True)
    return re.search(r'name="csrf" value="([^"]+)"', html).group(1)


def login(client, user="boss", pw="correct horse"):
    return client.post("/login", data={"username": user, "password": pw, "csrf": csrf(client)})


class FakeResp:
    def __init__(self, payload, status=200):
        self.payload, self.status = payload, status

    def raise_for_status(self):
        if self.status >= 400:
            raise RuntimeError("bad status")

    def json(self):
        return self.payload


# ---------------------------------------------------------------- auth

def test_dashboard_requires_login(client):
    r = client.get("/")
    assert r.status_code == 302 and r.headers["Location"].endswith("/login")


def test_api_requires_login(client):
    r = client.get("/api/summary")
    assert r.status_code == 401
    assert "businesses" not in r.get_data(as_text=True)


def test_wrong_password_rejected(client):
    r = login(client, pw="nope")
    assert r.status_code == 401
    assert client.get("/").status_code == 302


def test_login_needs_csrf(client):
    r = client.post("/login", data={"username": "boss", "password": "correct horse"})
    assert r.status_code == 400


def test_login_then_dashboard(client):
    r = login(client)
    assert r.status_code == 302
    page = client.get("/")
    assert page.status_code == 200
    html = page.get_data(as_text=True)
    assert "Command deck" in html and "initial-data" in html
    assert page.headers["X-Frame-Options"] == "DENY"
    assert "noindex" in page.headers["X-Robots-Tag"]
    assert page.headers["Cache-Control"] == "no-store"


def test_lockout_after_repeated_failures(client):
    for _ in range(5):
        login(client, pw="wrong")
    r = login(client)  # right password, but locked out
    assert r.status_code == 401
    assert "Too many tries" in r.get_data(as_text=True)


def test_no_default_password(monkeypatch):
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    c = app.test_client()
    html = c.get("/login").get_data(as_text=True)
    assert "set up yet" in html
    r = c.post("/login", data={"username": "admin", "password": "change-me"})
    assert c.get("/").status_code == 302


def test_password_hash_supported(monkeypatch):
    from werkzeug.security import generate_password_hash
    monkeypatch.setenv("ADMIN_PASSWORD_HASH", generate_password_hash("s3cret"))
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    c = app.test_client()
    assert login(c, user="admin", pw="s3cret").status_code == 302


def test_logout(client):
    login(client)
    token = csrf(client, "/")
    client.post("/logout", data={"csrf": token})
    assert client.get("/").status_code == 302


def test_health_reveals_nothing(client):
    body = client.get("/health").get_json()
    assert body == {"ok": True, "version": body["version"]}


def test_robots_disallow(client):
    assert "Disallow: /" in client.get("/robots.txt").get_data(as_text=True)


# ---------------------------------------------------------------- data

def test_missing_source_marked_not_guessed():
    b = sources.load_business(BY_ID["webly"], NOW)
    assert b["status"] == sources.MISSING
    assert b["this_week"]["money_in"] is None and b["this_week"]["net"] is None


def test_fetch_error_marked(monkeypatch):
    monkeypatch.setenv("FIBY_FEED_URL", "https://example.com/feed")

    def boom(*a, **k):
        raise ConnectionError("down")

    b = sources.load_business(BY_ID["fiby"], NOW, getter=boom)
    assert b["status"] == sources.ERROR
    assert b["this_week"]["money_in"] is None


def test_http_feed_url_refused(monkeypatch):
    monkeypatch.setenv("FIBY_FEED_URL", "http://example.com/feed")
    assert sources.load_business(BY_ID["fiby"], NOW)["status"] == sources.MISSING


def test_live_feed_cleaned_and_secrets_dropped(monkeypatch):
    monkeypatch.setenv("FIBY_FEED_URL", "https://example.com/feed")
    monkeypatch.setenv("FIBY_FEED_TOKEN", "tok")
    seen = {}

    def getter(url, headers, timeout):
        seen.update(headers)
        return FakeResp({
            "as_of": (NOW - timedelta(hours=1)).isoformat(),
            "this_week": {"money_in": 500, "money_out": 200, "wins": 4, "losses": 1},
            "last_week": {"money_in": "400", "money_out": 250},
            "balance": 123456, "open_trades": [{"pair": "XAUUSD"}], "api_key": "sk-live-xyz",
            "wins": ["Good week", {"text": "Another"}, 42],
            "links": [{"label": "Site", "url": "https://fibytrades.com/x"}, {"label": "Bad", "url": "javascript:alert(1)"}],
        })

    b = sources.load_business(BY_ID["fiby"], NOW, getter=getter)
    assert seen["Authorization"] == "Bearer tok"
    assert b["status"] == sources.LIVE
    assert b["this_week"]["net"] == 300
    assert b["last_week"]["net"] == 150
    assert b["wins"] == ["Good week", "Another"]
    flat = repr(b)
    assert "123456" not in flat and "XAUUSD" not in flat and "sk-live" not in flat and "tok" not in flat
    assert "javascript:" not in flat
    assert any(l["url"] == "https://fibytrades.com/x" for l in b["links"])


def test_old_feed_marked_stale(monkeypatch):
    monkeypatch.setenv("BETTING_FEED_URL", "https://example.com/feed")
    getter = lambda *a, **k: FakeResp({"as_of": (NOW - timedelta(days=3)).isoformat(), "this_week": {"money_in": 1, "money_out": 1}})
    b = sources.load_business(BY_ID["betting"], NOW, getter=getter)
    assert b["status"] == sources.STALE and "days ago" in b["reason"]


def test_feed_without_timestamp_is_stale(monkeypatch):
    monkeypatch.setenv("BETTING_FEED_URL", "https://example.com/feed")
    getter = lambda *a, **k: FakeResp({"this_week": {"money_in": 1, "money_out": 1}})
    assert sources.load_business(BY_ID["betting"], NOW, getter=getter)["status"] == sources.STALE


def test_only_get_requests_are_made(monkeypatch):
    import requests
    for m in ("post", "put", "patch", "delete"):
        monkeypatch.setattr(requests, m, lambda *a, **k: pytest.fail("write request attempted"))
    monkeypatch.setenv("FIBY_FEED_URL", "https://example.com/feed")
    sources.load_business(BY_ID["fiby"], NOW, getter=lambda *a, **k: FakeResp({}))


def test_totals_partial_when_some_missing(monkeypatch):
    monkeypatch.setenv("FIBY_FEED_URL", "https://example.com/feed")
    getter = lambda *a, **k: FakeResp({"as_of": NOW.isoformat(), "this_week": {"money_in": 100, "money_out": 40}})
    s = sources.summary(NOW, use_cache=False, getter=getter)
    assert s["totals"]["partial"] is True
    assert s["totals"]["counted"] == ["fiby"]
    assert s["totals"]["this_week"]["net"] == 60
    assert s["health"]["missing"] == 3


def test_no_totals_when_nothing_connected():
    s = sources.summary(NOW, use_cache=False)
    assert s["totals"]["this_week"]["money_in"] is None


def test_demo_mode_is_labelled(monkeypatch, client):
    monkeypatch.setenv("PARAGI_DEMO", "1")
    login(client)
    s = client.get("/api/summary?fresh=1").get_json()
    assert s["demo"] is True
    assert all(b["status"] in ("demo", "stale") for b in s["businesses"])
    assert all(b["reason"] for b in s["businesses"])


def test_links_env_override(monkeypatch):
    monkeypatch.setenv("WEBLY_LINKS", "Site|https://webly.example,Bad|ftp://x")
    b = sources.load_business(BY_ID["webly"], NOW)
    assert b["links"] == [{"label": "Site", "url": "https://webly.example"}]


def test_session_works_across_workers_without_secret_key(monkeypatch):
    monkeypatch.delenv("SECRET_KEY")
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "pw")
    a = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    b = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    assert a.secret_key == b.secret_key


def test_username_must_match(client):
    assert login(client, user="someone-else").status_code == 401


def hq_app(monkeypatch):
    from flask import Blueprint, render_template_string
    monkeypatch.setenv("ADMIN_PASSWORD", "pw")
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    bp = Blueprint("hq", __name__)
    bp.add_url_rule("/hq/", "page", lambda: render_template_string('<input name="csrf" value="{{ csrf_token() }}">'))
    app.register_blueprint(bp)
    return app.test_client()


def test_login_lands_on_hq_when_installed(monkeypatch):
    c = hq_app(monkeypatch)
    assert c.get("/login").headers["Location"].endswith("/hq/")
    tok = csrf(c, "/hq/")
    r = c.post("/login", data={"username": "admin", "password": "pw", "csrf": tok, "from": "hq"})
    assert r.headers["Location"].endswith("/hq/")
    home = c.get("/")
    assert home.status_code == 302 and home.headers["Location"].endswith("/hq/")


def test_hq_login_failure_and_lockout_redirect(monkeypatch):
    c = hq_app(monkeypatch)
    tok = csrf(c, "/hq/")
    bad = {"username": "admin", "password": "no", "csrf": tok, "from": "hq"}
    r = c.post("/login", data=bad)
    assert r.headers["Location"].endswith("/hq/?err=1")
    for _ in range(5):
        r = c.post("/login", data=bad)
    assert r.headers["Location"].endswith("/hq/?err=locked")
    assert c.get("/").status_code == 302


def test_login_lands_on_overview_without_hq(client):
    assert login(client).headers["Location"].endswith("/")


def test_spoofed_forwarded_for_does_not_lift_lockout(client):
    # Render appends the real address on the right; a visitor can only control the left-most value.
    for i in range(5):
        tok = csrf(client)
        client.post("/login", data={"username": "boss", "password": "wrong", "csrf": tok},
                    headers={"X-Forwarded-For": f"10.0.0.{i}, 203.0.113.7"})
    tok = csrf(client)
    r = client.post("/login", data={"username": "boss", "password": "correct horse", "csrf": tok},
                    headers={"X-Forwarded-For": "1.2.3.4, 203.0.113.7"})
    assert r.status_code == 401 and "Too many tries" in r.get_data(as_text=True)


def test_lockout_is_shared_between_workers(monkeypatch):
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "correct horse")
    worker_a = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False}).test_client()
    worker_b = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False}).test_client()
    for c in (worker_a, worker_b, worker_a, worker_b, worker_a):
        login(c, pw="wrong")
    r = login(worker_b)
    assert r.status_code == 401 and "Too many tries" in r.get_data(as_text=True)
