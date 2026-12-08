"""Extra admin logins, per-person money access, the Admins page, and live presence / seats / table chat."""
import re
from pathlib import Path

import pytest

import paragi_hq
from paragi import accounts, create_app
from paragi_hq import people

JSON = {"X-Requested-With": "paragi"}


@pytest.fixture(autouse=True)
def env(monkeypatch):
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "correct horse")
    monkeypatch.delenv("ADMIN_PASSWORD_HASH", raising=False)
    monkeypatch.delenv("PARAGI_DEMO", raising=False)
    users = accounts.entry("Sam", "team", "sam-password-1") + ";" + accounts.entry("Ria", "full", "ria-password-1")
    monkeypatch.setenv("PARAGI_USERS", users)


@pytest.fixture
def app(tmp_path):
    from paragi.lockout import Lockout
    a = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False, "LOCKOUT": Lockout(path=str(tmp_path / "lock.json")),
                    "PRESENCE_STORE": people.Store(path=str(tmp_path / "presence.json"))})
    paragi_hq.init_app(a)
    paragi_hq._store = None
    return a


def login(app, user, pw):
    c = app.test_client()
    c.get("/login")
    with c.session_transaction() as s:
        s["csrf"] = "t"
    r = c.post("/login", data={"csrf": "t", "username": user, "password": pw})
    return c, r


def test_parse_skips_bad_entries_and_never_lets_anyone_be_the_owner(monkeypatch):
    good = accounts.entry("Sam", "team", "x" * 10)
    raw = "\n".join([good, "boss|full|pbkdf2:x$y$z", "bad name!|team|a$b", "Kim|admin|a$b", "nohash|team|plain", good])
    assert list(accounts.parse(raw)) == ["sam"]


def test_passwords_are_stored_hashed():
    line = accounts.entry("Sam", "team", "sam-password-1")
    assert "sam-password-1" not in line and line.startswith("Sam|team|pbkdf2:sha256:")


def test_extra_admin_can_log_in_and_lands_on_hq(app):
    c, r = login(app, "sam", "sam-password-1")  # usernames ignore case
    assert r.status_code == 302 and r.headers["Location"].endswith("/hq/")
    with c.session_transaction() as s:
        assert s["admin"] is True and s["user"] == "Sam" and s["role"] == "team"


def test_wrong_password_for_extra_admin_fails(app):
    _, r = login(app, "Sam", "nope-nope-nope")
    assert r.status_code == 401


def test_owner_login_still_works(app):
    c, r = login(app, "boss", "correct horse")
    assert r.status_code == 302
    with c.session_transaction() as s:
        assert s["role"] == "owner"


def test_team_login_gets_no_money(app):
    c, _ = login(app, "Sam", "sam-password-1")
    assert c.get("/api/summary").status_code == 403
    assert c.get("/money").status_code == 302
    html = c.get("/hq/").get_data(as_text=True)
    assert 'data-summary=""' in html and 'data-money=""' in html and "£ Money" not in html
    assert "Admins" not in html
    pal = c.get("/hq/?view=palace").get_data(as_text=True)
    assert 'data-summary=""' in pal and "/admins" not in pal


def test_team_login_sees_masked_map(app):
    c, _ = login(app, "Sam", "sam-password-1")
    j = c.get("/hq/api/map").get_json()
    assert j.get("demo") is True
    text = str(j)
    assert not re.search(r"£\s?\d", text)


def test_full_login_sees_money(app):
    c, _ = login(app, "Ria", "ria-password-1")
    assert c.get("/api/summary").status_code == 200
    assert c.get("/hq/api/map").get_json().get("demo") is not True
    assert c.get("/admins").status_code == 403  # only the owner manages logins


def test_removing_someone_signs_them_out_at_once(app, monkeypatch):
    c, _ = login(app, "Sam", "sam-password-1")
    assert c.get("/hq/api/me").status_code == 200
    monkeypatch.setenv("PARAGI_USERS", accounts.entry("Ria", "full", "ria-password-1"))
    assert c.get("/hq/api/me").status_code == 401


def test_changing_access_takes_effect_at_once(app, monkeypatch):
    c, _ = login(app, "Sam", "sam-password-1")
    assert c.get("/api/summary").status_code == 403
    monkeypatch.setenv("PARAGI_USERS", accounts.entry("Sam", "full", "sam-password-1"))
    assert c.get("/api/summary").status_code == 200


def test_old_owner_sessions_still_work(app):
    c = app.test_client()
    with c.session_transaction() as s:
        s["admin"] = True
    j = c.get("/hq/api/me").get_json()
    assert j["owner"] is True and j["name"] == "boss" and j["money"] is True


def test_admins_page_builds_the_new_setting_without_storing_anything(app):
    c, _ = login(app, "boss", "correct horse")
    html = c.get("/admins").get_data(as_text=True)
    assert "Sam" in html and "Ria" in html and 'id="adm-value"' not in html
    with c.session_transaction() as s:
        csrf = s["csrf"]
    r = c.post("/admins", data={"csrf": csrf, "action": "add", "name": "Kim", "password": "kim-password-1", "access": "team"})
    html = r.get_data(as_text=True)
    m = re.search(r'id="adm-value"[^>]*>([^<]*)</textarea>', html)
    parsed = accounts.parse(m.group(1))
    assert set(parsed) == {"sam", "ria", "kim"} and parsed["kim"]["access"] == "team"
    assert "kim-password-1" not in html
    r = c.post("/admins", data={"csrf": csrf, "action": "remove", "name": "Sam"})
    value = re.search(r'id="adm-value"[^>]*>([^<]*)</textarea>', r.get_data(as_text=True)).group(1)
    assert set(accounts.parse(value)) == {"ria"}


def test_admins_page_rejects_short_passwords_and_owner_name(app):
    c, _ = login(app, "boss", "correct horse")
    c.get("/admins")
    with c.session_transaction() as s:
        csrf = s["csrf"]
    assert "at least 10" in c.post("/admins", data={"csrf": csrf, "action": "add", "name": "Kim", "password": "short", "access": "team"}).get_data(as_text=True)
    assert "your own login" in c.post("/admins", data={"csrf": csrf, "action": "add", "name": "BOSS", "password": "x" * 12, "access": "team"}).get_data(as_text=True)


def test_admins_page_needs_csrf_and_login(app):
    assert app.test_client().get("/admins").status_code == 302
    c, _ = login(app, "boss", "correct horse")
    assert c.post("/admins", data={"action": "add", "name": "Kim", "password": "x" * 12, "access": "team"}).status_code == 400


# ---------------------------------------------------------------- presence, seats, chat
def beat(c, **kw):
    return c.post("/hq/api/presence", json=kw, headers=JSON).get_json()


def test_presence_needs_login_and_json_header(app):
    assert app.test_client().post("/hq/api/presence", json={}, headers=JSON).status_code == 401
    c, _ = login(app, "Sam", "sam-password-1")
    assert c.post("/hq/api/presence", json={}).status_code == 400
    assert c.post("/hq/api/presence", data="x=1", headers=JSON).status_code == 400


def test_people_see_each_other_with_their_characters(app):
    boss, _ = login(app, "boss", "correct horse")
    sam, _ = login(app, "Sam", "sam-password-1")
    beat(boss, x=1, z=2, room="hall", char="uniform", skin=2, colour="#7fe0b4", hairstyle="afro", hat="captain", glasses="shades", top="#AABBCC", build=2)
    j = beat(sam, x=3, z=4, room="hall", char="robot", colour="#ff7a7a")
    assert [p["name"] for p in j["people"]] == ["boss"]
    them = j["people"][0]
    assert them["char"] == "uniform" and them["skin"] == 2 and them["colour"] == "#7fe0b4" and them["owner"] is True
    assert (them["hairstyle"], them["hat"], them["glasses"], them["top"], them["build"]) == ("afro", "captain", "shades", "#aabbcc", 2)
    j = beat(boss)
    assert j["people"][0]["name"] == "Sam" and j["people"][0]["char"] == "robot"


def test_bad_presence_values_are_cleaned():
    look = people.clean_look({"char": "<script>", "skin": 99, "colour": "red;", "hat": "crown", "top": "url(x)", "build": -4, "extra": "x"})
    assert look["char"] is None and look["skin"] == people.SKINS - 1 and look["colour"] == "#c9a25a"
    assert look["hat"] == "none" and look["top"] == "#16161b" and look["build"] == 0 and "extra" not in look
    assert set(look) == set(people.LOOK_KEYS)


def test_frontend_and_server_offer_the_same_parts():
    js = (Path(__file__).resolve().parents[1] / "paragi_hq/frontend/avatar.js").read_text()
    for key, allowed in people.CHOICES.items():
        block = re.search(key + r": \[(.*?)\],\n", js).group(1)
        assert tuple(re.findall(r"\['(\w+)'", block)) == allowed, key


def test_head_of_the_table_is_kept_for_the_owner(app):
    boss, _ = login(app, "boss", "correct horse")
    sam, _ = login(app, "Sam", "sam-password-1")
    ria, _ = login(app, "Ria", "ria-password-1")
    assert beat(sam, sit="board")["seat"] == ["board", 1]
    assert beat(ria, sit="board")["seat"] == ["board", 2]
    assert beat(boss, sit="board")["seat"] == ["board", 0]
    # seats stay put on the next heartbeat, and others see who is where
    j = beat(sam, sit="board")
    assert j["seat"] == ["board", 1]
    seats = {p["name"]: p["seat"] for p in j["people"]}
    assert seats == {"boss": ["board", 0], "Ria": ["board", 2]}


def test_standing_frees_the_seat(app):
    sam, _ = login(app, "Sam", "sam-password-1")
    ria, _ = login(app, "Ria", "ria-password-1")
    assert beat(sam, sit="trade")["seat"] == ["trade", 0]
    assert beat(ria, sit="trade")["seat"] is None  # one seat in the den
    beat(sam)
    assert beat(ria, sit="trade")["seat"] == ["trade", 0]


def test_people_drop_off_after_they_stop(app, monkeypatch):
    sam, _ = login(app, "Sam", "sam-password-1")
    ria, _ = login(app, "Ria", "ria-password-1")
    beat(sam, x=1)
    real = people.time.time
    monkeypatch.setattr(people.time, "time", lambda: real() + people.GONE_AFTER + 1)
    assert beat(ria)["people"] == []


def test_leave_removes_you(app):
    sam, _ = login(app, "Sam", "sam-password-1")
    ria, _ = login(app, "Ria", "ria-password-1")
    beat(sam)
    sam.post("/hq/api/presence", json={"leave": True}, headers=JSON)
    assert beat(ria)["people"] == []


def test_table_chat(app, tmp_path):
    boss, _ = login(app, "boss", "correct horse")
    sam, _ = login(app, "Sam", "sam-password-1")
    assert sam.post("/hq/api/chat", json={"text": "  shall we start?  "}, headers=JSON).status_code == 200
    assert boss.post("/hq/api/chat", json={"text": "<b>yes</b>"}, headers=JSON).status_code == 200
    j = boss.get("/hq/api/chat").get_json()
    assert [(m["name"], m["text"]) for m in j["messages"]] == [("Sam", "shall we start?"), ("boss", "<b>yes</b>")]
    assert boss.get(f"/hq/api/chat?after={j['messages'][0]['id']}").get_json()["messages"][0]["name"] == "boss"
    assert beat(sam)["chat_seq"] == j["seq"]
    assert sam.post("/hq/api/chat", json={"text": "   "}, headers=JSON).status_code == 400
    assert sam.post("/hq/api/chat", json={"text": "hi"}).status_code == 400  # no header: refused
    assert len(people.say(people.Store(path=str(tmp_path / "p2.json")), "x", "y" * 1000)["text"]) == people.CHAT_MAX_LEN


def test_palace_page_has_people_hooks(app):
    c, _ = login(app, "boss", "correct horse")
    html = c.get("/hq/?view=palace").get_data(as_text=True)
    for bit in ('data-presence="/hq/api/presence"', 'data-chat="/hq/api/chat"', 'data-me="/hq/api/me"', 'id="pl-pick"', 'data-pl="char"', "/admins"):
        assert bit in html


def test_shared_blackjack_table_over_http(app):
    sam, _ = login(app, "sam", "sam-password-1")
    ria, _ = login(app, "ria", "ria-password-1")
    assert app.test_client().get("/hq/api/bj").status_code in (401, 302)
    assert sam.post("/hq/api/bj", json={"a": "sit"}).status_code == 400  # needs the JSON header
    a = sam.post("/hq/api/bj", json={"a": "sit"}, headers=JSON).get_json()
    b = ria.post("/hq/api/bj", json={"a": "sit"}, headers=JSON).get_json()
    assert a["seat"] != b["seat"]
    st = sam.get("/hq/api/bj").get_json()
    assert sorted(s["name"] for s in st["seats"] if s) == ["Ria", "Sam"]
    assert [s["me"] for s in st["seats"] if s and s["name"] == "Sam"] == [True]
