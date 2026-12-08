"""Auto-refresh of the HQ project map: the converter, the safety checks, and how freshness is shown."""
import json
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path

import pytest
import requests

import paragi_hq

ROOT = Path(__file__).resolve().parents[1]
FIXTURE = ROOT / "tests/fixtures/command_centre_sample.html"
BUNDLED = json.loads((ROOT / "paragi_hq/data/map.json").read_text())
NOW = datetime(2026, 12, 8, 19, tzinfo=timezone.utc)
needs_node = pytest.mark.skipif(not shutil.which("node"), reason="node not installed")


def fresh(**kw):
    return paragi_hq.with_freshness({**json.loads(json.dumps(BUNDLED)), **kw}, NOW)


# ---------------------------------------------------------------- freshness: two clocks, five states
def test_built_in_copy_says_refresh_is_off():
    f = fresh()
    assert f["stale"] is True and f["freshness"]["level"] == "off"
    assert f["freshness"]["label"] == "DATA 10 DAYS OLD" and "Auto-refresh isn't switched on" in f["freshness"]["detail"]


def test_refresh_working_but_source_old():
    f = fresh(checked_at="2026-12-08T07:00:00Z")
    assert f["freshness"]["level"] == "stale" and f["check_age_hours"] == 12.0
    assert f["freshness"]["label"] == "CHECKED 12H AGO · SOURCE 10 DAYS OLD"
    assert "refresh the command centre" in f["freshness"]["detail"] and f["freshness"]["short"] == "SOURCE 10 DAYS OLD"


def test_fresh_source_and_check_is_live():
    f = fresh(snapshot="2026-12-08T09:00:00Z", checked_at="2026-12-08T18:30:00Z")
    assert f["stale"] is False and f["freshness"]["level"] == "ok" and f["freshness"]["label"] == "LIVE · CHECKED 30 MIN AGO"


def test_missed_refresh_is_late():
    f = fresh(snapshot="2026-12-07T09:00:00Z", checked_at="2026-12-06T07:00:00Z")
    assert f["stale"] is True and f["freshness"]["level"] == "late"
    assert f["freshness"]["label"].startswith("REFRESH LATE") and "may have stopped" in f["freshness"]["detail"]


def test_failed_fetch_is_an_error():
    f = fresh(checked_at="2026-12-08T07:00:00Z", source_error="Couldn't read the live map (ConnectionError).")
    assert f["freshness"]["level"] == "error" and f["freshness"]["label"] == "MAP REFRESH FAILED" and f["stale"] is True


# ---------------------------------------------------------------- a broken map never replaces a good one
@pytest.mark.parametrize("bad", [
    {},
    {"snapshot": "yesterday", "districts": [{"id": "hq"}], "projects": []},
    {**BUNDLED, "projects": BUNDLED["projects"][:2]},
    {**BUNDLED, "projects": [{**BUNDLED["projects"][0], "district": "nowhere"}] + BUNDLED["projects"][1:]},
    {**BUNDLED, "projects": [{**BUNDLED["projects"][0], "status": "weird"}] + BUNDLED["projects"][1:]},
    {**BUNDLED, "checked_at": "soon"},
])
def test_validate_rejects_broken_maps(bad):
    with pytest.raises(ValueError):
        paragi_hq.validate_map(bad)


def test_bundled_map_is_valid():
    assert paragi_hq.validate_map(BUNDLED) is BUNDLED


def test_half_written_live_map_falls_back(monkeypatch):
    class R:
        def raise_for_status(self): pass
        def json(self): return {"snapshot": "2026-12-08T09:00:00Z", "projects": []}
    monkeypatch.setenv("HQ_MAP_URL", "https://example.com/map.json")
    monkeypatch.setattr(paragi_hq.requests, "get", lambda url, **kw: R())
    paragi_hq._map_cache.update(at=0.0, data=None, url=None)
    d = paragi_hq.load_snapshot()
    assert d["snapshot"] == BUNDLED["snapshot"] and "built-in" in d["source_error"]
    assert paragi_hq.with_freshness(d, NOW)["freshness"]["level"] == "error"
    paragi_hq._map_cache.update(at=0.0, data=None, url=None)


def test_github_contents_url_gets_token_and_raw_accept(monkeypatch):
    seen = {}

    class R:
        def raise_for_status(self): pass
        def json(self): return BUNDLED
    monkeypatch.setenv("GITHUB_TOKEN", "t0k")
    monkeypatch.setattr(paragi_hq.requests, "get", lambda url, headers=None, **kw: seen.update(url=url, h=headers) or R())
    paragi_hq._fetch_map("https://api.github.com/repos/FF-trader12/the-black-book/contents/map.json?ref=claude/hq-map-data")
    assert seen["h"]["Authorization"] == "Bearer t0k" and seen["h"]["Accept"] == "application/vnd.github.raw+json"
    seen.clear()
    monkeypatch.setattr(paragi_hq.requests, "get", lambda url, headers=None, **kw: seen.update(h=headers) or R())
    paragi_hq._fetch_map("https://example.com/map.json")
    assert "Authorization" not in seen["h"]  # the token only ever goes to GitHub


# ---------------------------------------------------------------- the converter (Command Centre page -> map.json)
def run_refresh(tmp_path, html_path=FIXTURE):
    out = tmp_path / "map.json"
    p = subprocess.run(["node", str(ROOT / "paragi_hq/tools/refresh_map.mjs"), "--artifact", str(html_path), "--out", str(out),
                        "--version", "v-test"], capture_output=True, text=True, timeout=30)
    return p, (json.loads(out.read_text()) if out.exists() else None)


@needs_node
def test_converter_builds_a_valid_map(tmp_path):
    p, d = run_refresh(tmp_path)
    assert p.returncode == 0, p.stderr
    paragi_hq.validate_map(d)
    assert d["snapshot"] == "2026-12-07T09:30:00Z" and d["checked_at"].endswith("Z") and d["source_version"] == "v-test"
    by = {x["id"]: x for x in d["projects"]}
    assert by["swing"]["district"] == "fiby" and by["racing"]["district"] == "betting"
    assert by["newbiz"]["district"] == "studio" and by["newbiz"]["status"] == "idle"  # new project, odd status made safe
    assert [link["url"] for link in by["swing"]["links"]] == ["https://claude.ai/artifact/QeomSev9AHTfRhY4s6LuBU"]  # no javascript:
    assert by["studio"]["claude"].startswith("https://claude.ai/code/project/")  # kept from the built-in table
    assert by["studio"]["live_agents"] == 4 and by["hq"]["live_agents"] == 2
    assert by["racing"]["metrics"][0]["value"] == "+£4.10"
    ups = {k["name"]: k["at"] for p_ in d["projects"] for k in p_["children"] if k["kind"] == "update"}
    assert ups["Settled 6 Dec."] == "2026-12-07T09:20:00Z" and ups["Last year entry."].startswith("2025-12-31")
    assert any(k["kind"] == "schedule" and k["name"] == "Racing Desk daily run" for k in by["racing"]["children"])
    ideas = [k for k in by["hq"]["children"] if k["kind"] == "idea"]
    assert [i["status"] for i in ideas] == ["researched", "parked"]
    assert d["feeds"] == [{"from": "swing", "to": "fiby", "label": "Signals"}]  # feed to a missing project dropped
    assert {x["lead"] for x in d["districts"]} <= set(by)


@needs_node
def test_converter_refuses_a_page_without_projects(tmp_path):
    page = tmp_path / "page.html"
    page.write_text("<html><script>const SNAP=Date.parse('2026-12-07T09:30:00Z');</script></html>")
    p, d = run_refresh(tmp_path, page)
    assert p.returncode == 1 and "no project table" in p.stderr and d is None


@needs_node
def test_converter_runs_no_code_from_the_page(tmp_path):
    page = tmp_path / "page.html"
    html = FIXTURE.read_text().replace("const FEEDS=[", "const FEEDS=(process.exit(7),[")
    html = html.replace("['studio','clips','Clip cutting']];", "['studio','clips','Clip cutting']]);")
    page.write_text(html)
    p, d = run_refresh(tmp_path, page)
    assert p.returncode == 0, p.stderr  # process isn't reachable from the sandbox, so FEEDS just falls back
    assert any("FEEDS" in n for n in d["refresh_notes"])


@needs_node
def test_builder_still_reproduces_the_bundled_map(tmp_path):
    p = subprocess.run(["node", "--input-type=module", "-e",
                        f"import {{ buildMap }} from '{ROOT}/paragi_hq/tools/build_map_data.mjs'; console.log(JSON.stringify(buildMap()))"],
                       capture_output=True, text=True, timeout=30)
    assert p.returncode == 0, p.stderr
    assert json.loads(p.stdout) == BUNDLED


def test_api_map_carries_freshness(monkeypatch):
    from paragi import create_app
    monkeypatch.setenv("SECRET_KEY", "x")
    monkeypatch.delenv("HQ_MAP_URL", raising=False)
    monkeypatch.delenv("HQ_MAP_JSON", raising=False)
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    paragi_hq.init_app(app)
    c = app.test_client()
    with c.session_transaction() as s:
        s["admin"] = True
    j = c.get("/hq/api/map").get_json()
    assert j["freshness"]["level"] in {"ok", "off"} and j["freshness"]["label"] and j["check_age_hours"] is None
