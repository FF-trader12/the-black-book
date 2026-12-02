"""Live GitHub layer for Paragi HQ: repos, open PRs and latest commits for one owner. Read-only, server-side.

Uses HQ_GITHUB_TOKEN or GITHUB_TOKEN (a read-only fine-grained token the owner adds in the host settings) when present; without it, only
public repos are visible and GitHub's free unauthenticated limit applies, so results are cached. The token never leaves
the server and is never put in a response.
"""
import json
import os
import threading
import time
from datetime import datetime, timezone

import requests

API = "https://api.github.com"
CACHE_SECONDS = 300
_lock = threading.Lock()
_cache = {"at": 0.0, "data": None}

# Which map project each repo belongs to. Unlisted repos appear in the "Code" district.
REPO_PROJECT = {
    "fiby": "site",
    "the-black-book": "hq",
}


def _get(path, token, params=None):
    headers = {"Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "paragi-hq"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    r = requests.get(API + path, headers=headers, params=params or {}, timeout=8)
    r.raise_for_status()
    return r.json()


def fetch(owner, token):
    repos = _get("/user/repos", token, {"per_page": 100, "sort": "pushed", "affiliation": "owner"}) if token \
        else _get(f"/users/{owner}/repos", None, {"per_page": 100, "sort": "pushed"})
    out = []
    for r in repos[:30]:
        name = r["name"]
        item = {"name": name, "full_name": r["full_name"], "url": r["html_url"], "private": r.get("private", False),
                "pushed_at": r.get("pushed_at"), "description": r.get("description") or "", "language": r.get("language"),
                "project": REPO_PROJECT.get(name.lower()), "pulls": [], "commits": []}
        try:
            item["pulls"] = [{"number": p["number"], "title": p["title"], "url": p["html_url"], "draft": p.get("draft", False),
                              "updated_at": p.get("updated_at")}
                             for p in _get(f"/repos/{r['full_name']}/pulls", token, {"state": "open", "per_page": 10})]
            item["commits"] = [{"sha": c["sha"][:7], "message": (c["commit"]["message"] or "").split("\n")[0][:120],
                                "url": c["html_url"], "at": c["commit"]["committer"]["date"]}
                               for c in _get(f"/repos/{r['full_name']}/commits", token, {"per_page": 5})]
        except requests.RequestException:
            pass
        out.append(item)
    return out


def snapshot(now=None):
    owner = os.getenv("HQ_GITHUB_OWNER", "FF-trader12")
    token = (os.getenv("HQ_GITHUB_TOKEN") or os.getenv("GITHUB_TOKEN") or "").strip()
    now = now or time.time()
    fixture = os.getenv("HQ_GITHUB_FIXTURE", "").strip()  # local testing and demo screenshots only
    if fixture:
        with open(fixture, encoding="utf-8") as f:
            return {**json.load(f), "ok": True, "fixture": True}
    with _lock:
        if _cache["data"] is not None and now - _cache["at"] < CACHE_SECONDS:
            return _cache["data"]
    try:
        data = {"ok": True, "owner": owner, "authenticated": bool(token), "repos": fetch(owner, token)}
    except requests.RequestException as e:
        stale = _cache["data"]
        if stale:
            return {**stale, "ok": False, "stale": True, "error": "GitHub unreachable, showing last good copy"}
        return {"ok": False, "owner": owner, "authenticated": bool(token), "repos": [], "error": f"GitHub unreachable ({type(e).__name__})"}
    data["fetched_at"] = datetime.now(timezone.utc).isoformat()
    with _lock:
        _cache.update(at=now, data=data)
    return data
