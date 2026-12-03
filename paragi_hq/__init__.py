"""Paragi HQ: the owner's full-screen 3D command map of every Paragi Ltd project.

Flask blueprint "hq" mounted at /hq. Admin only (session["admin"] is True), read-only, and nothing here can change a
bot, money or a setting. Data comes from:
  * paragi_hq/data/map.json: the Paragi Command Centre snapshot (projects, threads, skills, links). Rebuild it with
    `node paragi_hq/tools/build_map_data.mjs`, or point HQ_MAP_JSON at a newer file (hook for a scheduled refresh).
  * GitHub, live: repos, open PRs and recent commits for HQ_GITHUB_OWNER (default FF-trader12), read server-side with
    the optional read-only token GITHUB_TOKEN (or HQ_GITHUB_TOKEN) set in the host settings. Cached for a few minutes.
The AI brain is not connected yet: /hq/api/ask answers with a clear "not connected" placeholder (see brain.py).
"""
import json
import os
import re
from datetime import datetime, timezone
from functools import wraps
from pathlib import Path

from flask import Blueprint, current_app, jsonify, redirect, render_template, request, session, url_for

from . import brain, github_live

HERE = Path(__file__).resolve().parent
bp = Blueprint("hq", __name__, url_prefix="/hq", template_folder="templates",
               static_folder="static", static_url_path="/static")

STALE_AFTER_HOURS = 48


def is_admin():
    return session.get("admin") is True


def admin_required(api=False):
    def deco(fn):
        @wraps(fn)
        def inner(*a, **kw):
            if not is_admin():
                if api:
                    return jsonify(error="login required"), 401
                try:
                    return redirect(url_for("login", next=request.path))
                except Exception:  # app without a "login" endpoint
                    return "Login required", 401
            return fn(*a, **kw)
        return inner
    return deco


def load_snapshot():
    """The project map. HQ_MAP_JSON lets a scheduled refresh drop in a newer file without a deploy."""
    path = Path(os.getenv("HQ_MAP_JSON") or HERE / "data" / "map.json")
    with open(path, encoding="utf-8") as f:
        return json.load(f)


_MONEY = re.compile(r"[−\-+]?(?:£|\$|€)\s?\d[\d,]*(?:\.\d+)?(?:k|m)?|[−\-+]?\d[\d,]*(?:\.\d+)?\s?(?:%|SOL\b)|\bPF\s?\d[\d,]*(?:\.\d+)?", re.I)


def scrub(text):
    """Demo mode: hide every money, percent and score figure (for screenshots and clips)."""
    if not isinstance(text, str):
        return text
    return _MONEY.sub("•••", text)


def demo_copy(data):
    def walk(v, key=None):
        if isinstance(v, dict):
            return {k: walk(x, k) for k, x in v.items()}
        if isinstance(v, list):
            return [walk(x, key) for x in v]
        if key in ("url", "claude", "id", "district", "status", "kind", "at", "from", "to", "snapshot"):
            return v
        return scrub(v)
    out = walk(data)
    out["demo"] = True
    return out


def with_freshness(data, now=None):
    now = now or datetime.now(timezone.utc)
    snap = datetime.fromisoformat(data["snapshot"].replace("Z", "+00:00"))
    age_h = (now - snap).total_seconds() / 3600
    data["age_hours"] = round(age_h, 1)
    data["stale"] = age_h > STALE_AFTER_HOURS
    return data


def demo_on():
    """Demo figures: ?demo=1, or PARAGI_DEMO=1 in the host settings (same switch as the dashboard)."""
    return bool(request.args.get("demo")) or os.getenv("PARAGI_DEMO", "") == "1"


@bp.after_request
def _headers(resp):
    resp.headers.setdefault("Cache-Control", "no-store")
    resp.headers.setdefault("X-Robots-Tag", "noindex, nofollow")
    return resp


LOGIN_ERRORS = {
    "1": "That username or password isn't right.",
    "locked": "Too many tries. Wait 15 minutes and try again.",
    "setup": "Login isn't set up yet. Add ADMIN_PASSWORD in Render's environment settings.",
}


@bp.route("/")
def page():
    """Logged out: the research ball asks for the admin login (no project data is sent). Logged in: the map."""
    if not is_admin():
        has_login = "login" in current_app.view_functions
        return render_template("hq_gate.html", has_login=has_login, standby=bool(request.args.get("standby")),
                               error=LOGIN_ERRORS.get(request.args.get("err", ""))), 200
    if request.args.get("view") == "palace":
        return render_template("hq_palace.html", demo=demo_on())
    if request.args.get("classic"):
        return render_template("hq.html", locked=False, demo=demo_on())
    return render_template("hq_lab.html", demo=demo_on())


@bp.route("/api/map")
@admin_required(api=True)
def api_map():
    data = with_freshness(load_snapshot())
    if demo_on():
        data = demo_copy(data)
    data["brain"] = brain.status()
    return jsonify(data)


@bp.route("/api/github")
@admin_required(api=True)
def api_github():
    return jsonify(github_live.snapshot())


@bp.route("/api/ask", methods=["POST"])
@admin_required(api=True)
def api_ask():
    q = ((request.get_json(silent=True) or {}).get("q") or "").strip()[:500]
    return jsonify(brain.answer(q))


def init_app(app):
    """Register Paragi HQ on an app. Safe to call once."""
    if "hq" not in app.blueprints:
        app.register_blueprint(bp)
    return app
