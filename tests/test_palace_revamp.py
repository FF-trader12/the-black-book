"""The Palace revamp: the upper floor, the roof and the third-person view ship in the bundle, the page has the view switch,
and the vault only ever shows money through the same summary link the rest of HQ uses (empty for logins without money)."""
from pathlib import Path

import pytest

import paragi_hq
from paragi import create_app

ROOT = Path(__file__).resolve().parents[1]
SRC = (ROOT / "paragi_hq/frontend/palace.js").read_text()
BUNDLE = (ROOT / "paragi_hq/static/palace/palace.js").read_text()


@pytest.fixture
def admin(monkeypatch):
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "boss-password-1")
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    monkeypatch.delenv("PARAGI_DEMO", raising=False)
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    paragi_hq.init_app(app)
    c = app.test_client()
    with c.session_transaction() as s:
        s["admin"] = True
    return c


def test_new_rooms_are_in_the_built_bundle():
    for name in ("The Long Gallery", "The Owner's Study", "The Vault", "The Observatory", "The Balcony", "The Roof Stair"):
        assert name in SRC, name
        assert name in BUNDLE, name + " missing from the built bundle: run paragi_hq/frontend/build.sh"


def test_stairs_lead_somewhere_walkable():
    # floor heights for the landing, the upper floor and the roof, and the walking surfaces that join them
    assert "const Y1 = 5.05, Y2 = 10.2, Y3 = 15.8" in SRC
    assert "function floorAt(" in SRC and "function buildSurfaces()" in SRC and "buildSurfaces();" in SRC


def test_third_person_switch_on_the_page(admin):
    html = admin.get("/hq/?view=palace").get_data(as_text=True)
    assert 'data-pl="view"' in html and "V for third person" in html
    assert "pl_view" in BUNDLE


def test_vault_reads_money_only_from_the_summary_link():
    start = SRC.index("function moneyPaint(")
    vault = SRC[start:SRC.index("function openBrief(")]
    assert "body.dataset.summary" in vault and "HIDDEN FOR YOUR LOGIN" in vault
    assert "fetch(" in vault and vault.count("fetch(") == 1
    for bad in ("balance", "api_key", "secret", "token"):
        assert bad not in vault.lower(), bad
