# Daily HQ map refresh

The HQ project map comes from the owner's **Paragi Command Centre** page
(https://claude.ai/artifact/6DeB8FSZaFrGnWmmtpRm2z). Only a Claude session signed in as the owner can read that page,
so the refresh is a free daily Claude scheduled task (no paid service, no server job). It publishes `map.json` to a
**private** data repo, `FF-trader12/paragi-hq-data`; the site reads it from there through `HQ_MAP_URL`, so no deploy is
needed. Not this repo: the-black-book is public, and the map lists every project, what's waiting on the owner and paper
results.

## One-time setup (owner, in Render)

Add this environment variable to the web service:

```
HQ_MAP_URL=https://api.github.com/repos/FF-trader12/paragi-hq-data/contents/map.json
```

and add `paragi-hq-data` to the repos the existing read-only fine-grained `GITHUB_TOKEN` can read (Contents: read).
The token is sent only to GitHub. Nothing else changes. Until it is set, HQ says "DATA N DAYS OLD" and that auto-refresh is off.

## What the daily task does

1. Read the whole Command Centre page with the artifact tools (every part, same version) and save it as
   `/tmp/cc.html`. Note the version id.
2. Clone the-black-book (`main`, for the tool) and the private data repo.
3. Run `node paragi_hq/tools/refresh_map.mjs --artifact /tmp/cc.html --out <data checkout>/map.json --version <id>`
   from the-black-book. If it exits non-zero, push nothing and report the error.
4. Commit `map.json` ("HQ map refresh <date>") in the data repo and push. This never deploys the site.
5. Never touch `main`, a trading bot, a live strategy or a secret.

## How HQ shows it

`/hq/api/map` returns `freshness` with two clocks: `snapshot` (when the Command Centre itself was last updated) and
`checked_at` (when the refresh last worked).

| Label | Means |
|---|---|
| `LIVE · CHECKED 3H AGO` | Refresh worked and the Command Centre is under 48 hours old |
| `CHECKED 3H AGO · SOURCE 10 DAYS OLD` | Refresh works, but the Command Centre hasn't been updated. Ask Paragi HQ to "refresh the command centre" |
| `REFRESH LATE · LAST 2 DAYS AGO` | The daily task hasn't published for over 36 hours |
| `MAP REFRESH FAILED` | The site couldn't read the published map right now; showing the last good or built-in copy |
| `DATA 10 DAYS OLD` | `HQ_MAP_URL` isn't set, so this is the copy built into the site |

A published map that is incomplete or malformed is rejected (`validate_map`), and the last good copy stays on screen.
