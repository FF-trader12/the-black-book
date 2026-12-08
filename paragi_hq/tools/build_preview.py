"""Builds one self-contained HTML file of Paragi HQ for design review (demo figures, no server, no login).

    python paragi_hq/tools/build_preview.py OUT.html [github_fixture.json]
"""
import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from paragi_hq import demo_copy, load_snapshot, with_freshness, brain  # noqa: E402

HQ = ROOT / "paragi_hq"


def b64(p, mime):
    return f"data:{mime};base64," + base64.b64encode(Path(p).read_bytes()).decode()


def payload(gh_path):
    data = demo_copy(with_freshness(load_snapshot()))
    data["brain"] = brain.status()
    gh = json.loads(Path(gh_path).read_text()) if gh_path else {"ok": False, "repos": [], "error": "GitHub is live on the real site only"}
    if gh_path:
        gh["ok"] = True
    return json.dumps({"map": data, "github": gh}).replace("</", "<\\/")


def lab(out, gh_path=None):
    """The current HQ page (Oracle-engine command map)."""
    css = (HQ / "static/lab/lab.css").read_text()
    css = re.sub(r"url\(\.\./fonts/([^)]+)\)", lambda m: f"url({b64(HQ / 'static/fonts' / m.group(1), 'font/woff2')})", css)
    tpl = (HQ / "templates/hq_lab.html").read_text().replace('{% include "_pg_intro.html" %}', (HQ / "templates/_pg_intro.html").read_text())
    body = tpl[tpl.index('<div id="pg-intro"'):tpl.index("<noscript>")]
    mark = b64(ROOT / "paragi/static/img/paragi-mark.png", "image/png")
    body = re.sub(r"\{\{ url_for\('static', filename='img/paragi-mark.png'\) \}\}", mark, body)
    body = re.sub(r'<form class="ho-out".*?</form>', '', body, flags=re.S)
    js = "\n".join((HQ / "static/lab" / f).read_text() for f in ("galaxy.js", "hqlab.js")).replace("</script", "<\\/script")
    html = f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Paragi HQ preview</title><style>{css}</style></head>
<body class="lab" data-api="/hq/api/map" data-gh="/hq/api/github" data-classic="#" data-mark="{mark}" data-demo="1" data-city="1">
{body}<script type="application/json" id="hq-static">{payload(gh_path)}</script>
<script>{js}</script>
</body></html>"""
    Path(out).write_text(html)
    print(out, round(len(html) / 1024), "KB")


def demo_summary():
    """Sample money for the preview only (clearly marked SAMPLE): the same demo the dashboard shows with PARAGI_DEMO on."""
    import os
    os.environ["PARAGI_DEMO"] = "1"
    from paragi import sources
    return sources.summary(use_cache=False)


def palace(out, gh_path=None):
    """The walk-through Paragi Palace (three.js, bundled in static/palace/palace.js)."""
    css = (HQ / "static/palace/palace.css").read_text() + "\n" + (HQ / "static/palace/drive.css").read_text()
    css = re.sub(r"url\(\.\./fonts/([^)]+)\)", lambda m: f"url({b64(HQ / 'static/fonts' / m.group(1), 'font/woff2')})", css)
    tpl = (HQ / "templates/hq_palace.html").read_text()
    body = tpl[tpl.index('<canvas id="pl-gl"'):tpl.index("<noscript>")]
    mark = b64(ROOT / "paragi/static/img/paragi-mark.png", "image/png")
    body = re.sub(r"\{\{ url_for\('static', filename='img/paragi-mark.png'\) \}\}", mark, body)
    body = re.sub(r'<form class="pl-out".*?</form>', '', body, flags=re.S)
    body = re.sub(r"\{\{ url_for\('hq.page'\) \}\}", "#", body)
    body = re.sub(r"\{% if links\.money %\}(.*?)\{% endif %\}", lambda m: m.group(1).replace("{{ links.money }}", "#"), body, flags=re.S)
    body = re.sub(r"\{% if .*?%\}.*?\{% endif %\}", "", body, flags=re.S).replace("{{ me.name }}", "Owner")
    body = re.sub(r"<form method=\"post\".*?</form>", "", body, flags=re.S)
    js = (HQ / "static/palace/palace.js").read_text().replace("</script", "<\\/script")
    summary = "data:application/json;base64," + base64.b64encode(json.dumps(demo_summary()).encode()).decode()
    html = f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Paragi Palace preview</title><style>{css}</style></head>
<body class="palace" data-api="/hq/api/map" data-home="#" data-demo="1" data-summary="{summary}" data-money="#">
{body}<script type="application/json" id="hq-static">{payload(gh_path)}</script>
<script type="module">{js}</script>
</body></html>"""
    Path(out).write_text(html)
    print(out, round(len(html) / 1024), "KB")


def main(out, gh_path=None):
    if "--palace" in sys.argv:
        return palace(out, gh_path)
    if "--classic" not in sys.argv:
        return lab(out, gh_path)
    css = (HQ / "static/hq.css").read_text()
    css = re.sub(r"url\(fonts/([^)]+)\)", lambda m: f"url({b64(HQ / 'static/fonts' / m.group(1), 'font/woff2')})", css)
    js = (HQ / "static/hq.js").read_text().replace("</script", "<\\/script")
    data = demo_copy(with_freshness(load_snapshot()))
    data["brain"] = brain.status()
    gh = json.loads(Path(gh_path).read_text()) if gh_path else {"ok": False, "repos": [], "error": "GitHub is live on the real site only"}
    if gh_path:
        gh["ok"] = True
    blob = json.dumps({"map": data, "github": gh}).replace("</", "<\\/")
    mark = b64(ROOT / "paragi/static/img/paragi-mark.png", "image/png")
    html = f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Paragi HQ preview</title><style>{css}</style></head>
<body class="hq is-demo" data-api="/hq/api/map" data-gh="/hq/api/github" data-ask="/hq/api/ask" data-mark="{mark}" data-demo="1">
<canvas id="gl" aria-hidden="true"></canvas><div id="labels" aria-hidden="true"></div><div id="ui"></div>
<script type="application/json" id="hq-static">{blob}</script>
<script type="module">{js}</script>
</body></html>"""
    Path(out).write_text(html)
    print(out, round(len(html) / 1024), "KB")


if __name__ == "__main__":
    main(*[a for a in sys.argv[1:] if a not in ("--classic", "--palace")])
