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


def main(out, gh_path=None):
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
    main(*sys.argv[1:])
