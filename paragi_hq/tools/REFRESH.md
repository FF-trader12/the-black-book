# Daily HQ map refresh

The HQ project map comes from the owner's **Paragi Command Centre** page
(https://claude.ai/artifact/6DeB8FSZaFrGnWmmtpRm2z). Only a Claude session signed in as the owner can read that page,
so the refresh is a free daily Claude scheduled task (no paid service, no server job). It publishes `map.json` to the
data branch `claude/hq-map-data`; the site reads it from there through `HQ_MAP_URL`, so no deploy is needed.

## One-time setup (owner, in Render)

Add this environment variable to the web service:

```
HQ_MAP_URL=https://api.github.com/repos/FF-trader12/the-black-book/contents/map.json?ref=claude/hq-map-data
```

The existing read-only `GITHUB_TOKEN` is sent with it (only to GitHub), so the private repo can be read. Nothing else
changes. Until it is set, HQ says "DATA N DAYS OLD" and that auto-refresh is off.

## What the daily task does

1. Read the whole Command Centre page with the artifact tools (every part, same version) and save it as
   `/tmp/cc.html`. Note the version id.
2. Clone the repo, check out the data branch (create it as an orphan branch with only `map.json` the first time).
3. Run `node paragi_hq/tools/refresh_map.mjs --artifact /tmp/cc.html --out <data checkout>/map.json --version <id>`
   from a checkout of `main`. If it exits non-zero, push nothing and report the error.
4. Commit `map.json` ("HQ map refresh <date>") and push the data branch. Pushing to this branch never deploys.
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
