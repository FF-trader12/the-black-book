# Paragi Ltd dashboard

One admin-only page showing how every Paragi business is doing: FIBY, Betting, Webly and Fiverr.
Money in and out, this week vs last, wins and losses, what needs the owner, and quick links.

- **Read-only.** The dashboard only makes GET requests to each business's own feed. It can't change a bot, strategy or account.
- **Honest about data.** A business with no feed shows *Not connected*; a failing feed shows *Error*; numbers older than 36 hours (or with no timestamp) show *Stale*. Totals say how many businesses they cover. Nothing is guessed.
- **Private.** Behind a login. Balances, open trades, positions and keys are dropped even if a feed sends them. Not financial advice; no signals are sold.

## Run on Render

`render.yaml` is ready. Start command: `gunicorn app:app`. Set these in Render > Environment (never commit them):

| Variable | What it is |
|---|---|
| `ADMIN_USERNAME` | Login name (default `admin`) |
| `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH` | Login password (there is no default; login stays off until set) |
| `PARAGI_USERS` | Extra admin logins, made on the owner's **Admins** page (`/admins`). Each is `name|access|password-hash`; `access` is `team` (palace, meetings and projects, money hidden) or `full` (everything). Passwords are only stored hashed |
| `SECRET_KEY` | Long random string; Render can generate it |
| `<BIZ>_FEED_URL` | HTTPS URL of a business's JSON feed (`FIBY`, `BETTING`, `WEBLY`, `FIVERR`) |
| `<BIZ>_FEED_TOKEN` | Optional read-only token, sent as `Authorization: Bearer …` |
| `<BIZ>_LINKS` | Optional quick links: `Label|https://…,Label 2|https://…` |
| `PARAGI_STALE_HOURS` | Hours before data is marked stale (default 36) |
| `PARAGI_DEMO` | `1` shows clearly labelled sample numbers, for previews only |
| `PARAGI_PROXY_HOPS` | Proxies in front of the app that add `X-Forwarded-For` (default `1`, right for Render). The login lockout only trusts these hops |
| `HQ_MAP_URL` | Turns on the daily HQ map refresh. Set it to `https://api.github.com/repos/FF-trader12/paragi-hq-data/contents/map.json`, a private data repo (see `paragi_hq/tools/REFRESH.md`). Re-read every 10 minutes; a broken or missing map falls back to the last good copy, then the built-in file, and HQ says so |
| `HQ_MARKETS_OFF` | `1` turns off the live market prices |

## Built-in business connectors

A business with no `<BIZ>_FEED_URL` is read by the built-in connectors in `paragi/connectors.py` (read-only GETs, free sources, cached 5 minutes). Paper results (practice trades and bets) are always labelled **Paper** and are never put into money in, money out or the Paragi totals.

| Business | Source | What it gives | Settings |
|---|---|---|---|
| FIBY | `https://fibytrades.com/proof/chain.json`, FIBY's public proof chain | Closed paper swing trades this week vs last (won, lost, result in R), plus spot and APEX paper activity. Closed records only; no open trades, levels or prices | On by default. `FIBY_PROOF_URL` to change, `FIBY_PROOF_OFF=1` to switch off |
| Betting | `horse-racing/paper_bets.csv` in the private `FF-trader12/fiby-betting` repo | Settled paper bets this week vs last (paper £ on paper stakes). Flags the log when it stops being updated | Needs `GITHUB_TOKEN` with read-only Contents on `fiby-betting`. `BETTING_LOG_REPO`, `BETTING_LOG_PATH`, `BETTING_LOG_OFF=1` |
| Any (Fiverr, Webly, real FIBY or Betting money) | `PARAGI_LEDGER_URL`: a CSV of real money | Money in and out per business, this week vs last, and 14 days | See below |

**Money ledger.** Fiverr and Webly have no free API for earnings, so real money comes from a small CSV the owner (or a business's own Claude task) adds a row to for each sale or cost:

```csv
date,business,money_in,money_out,note
2026-12-08,fiverr,85.00,,Logo order (after Fiverr's 20%)
2026-12-08,webly,349,,Starter site, Bakery
2026-12-09,webly,,12,Hosting
```

`business` is `fiby`, `betting`, `webly` or `fiverr`. Keep the file in a **private** repo (this repo is public) and set `PARAGI_LEDGER_URL` to its GitHub API address, for example `https://api.github.com/repos/FF-trader12/paragi-ledger/contents/money.csv`; the read-only `GITHUB_TOKEN` is sent only to GitHub. If nobody adds a row for 8 days (`PARAGI_LEDGER_STALE_DAYS`), every business on it shows as *Stale* rather than as a quiet week.

## Feed format

Each business exposes one JSON document. Every field is optional; anything missing shows as missing.

```json
{
  "as_of": "2026-12-02T16:00:00Z",
  "currency": "GBP",
  "this_week": { "money_in": 620.5, "money_out": 410, "wins": 5, "losses": 2 },
  "last_week": { "money_in": 488.7, "money_out": 353 },
  "daily": [ { "date": "2026-12-01", "money_in": 90, "money_out": 61 } ],
  "wins": ["Gold swing model beat buy-and-hold"],
  "losses": ["Spot model flat for 5 days"],
  "needs_owner": ["Review Leverage Lab results before Friday"],
  "links": [ { "label": "fibytrades.com", "url": "https://fibytrades.com" } ],
  "paper": { "unit": "R", "this_week": { "pnl": 2.8, "trades": 5, "wins": 3, "losses": 2 }, "last_week": { "pnl": 1.8, "trades": 4 } }
}
```

`paper` is optional and is for practice results only (`unit` is `R` or `GBP`); it is shown with a Paper label and never counted as money.

Only these fields are read. Links must be `https://`.

## Develop

```bash
pip install -r requirements-dev.txt
PARAGI_DEMO=1 PARAGI_INSECURE_COOKIES=1 ADMIN_PASSWORD=dev python app.py   # http://localhost:10000
pytest -q
```

The old *Black Book of Memes* bot this repo used to hold is in git history at commit `533ce51`.

## Money deck

Login lands on Paragi HQ. The money deck (money in and out per business, this week vs last, wins and losses, needs you, quick links and live market prices) opens from HQ's **£ Money** button, the Palace, or `/money`.

## Live market prices

`/hq/api/markets` (admin only) reads free, keyless sources on the server: Kraken (BTC, ETH, SOL, PAXG prices and candles), gold-api.com (gold and silver) and the European Central Bank via Frankfurter (GBP/USD, GBP/EUR). Every price carries its source and time. A failing source shows its last good copy marked stale, or nothing; prices are never made up. Display only, not financial advice. They feed the money deck, HQ's money panel and the Trading Den wall in the Palace.

## Paragi HQ (3D command map)

`/hq` is the owner's full-screen 3D map of every Paragi project (blueprint `hq`, package `paragi_hq/`). Logged out, the
research ball asks for the admin login; logged in, you scroll into the ball to open the map: districts, then projects,
then each project's Claude threads, skills, ideas, links and GitHub repos and PRs. Read-only: it cannot change a bot,
money or a setting.

- **Project data:** `paragi_hq/data/map.json`, built from the Paragi Command Centre snapshot by
  `node paragi_hq/tools/build_map_data.mjs`. A free daily Claude task refreshes it from the Command Centre with
  `paragi_hq/tools/refresh_map.mjs` and publishes it to the private `paragi-hq-data` repo, read via `HQ_MAP_URL`
  (runbook: `paragi_hq/tools/REFRESH.md`). HQ shows two clocks, when the refresh last worked and how old the Command
  Centre is, and says plainly when the refresh is off, late or failing.
- **Live GitHub (optional):** add `GITHUB_TOKEN` (or `HQ_GITHUB_TOKEN`): a fine-grained token with read-only Contents, Pull requests and Metadata on your repos, in Render to include private repos.
  Without it only public repos show. `HQ_GITHUB_OWNER` defaults to `FF-trader12`. Map repos to projects in
  `paragi_hq/github_live.py` (`REPO_PROJECT`).
- **Demo figures:** `?demo=1` or `PARAGI_DEMO=1` masks every money, percent and score figure (for screenshots).
- **AI brain:** not connected yet. `paragi_hq/brain.py` is the placeholder; the search bar searches the map meanwhile.
- **Front end:** `paragi_hq/frontend/*.js` bundled with three.js into `paragi_hq/static/hq.js` by
  `paragi_hq/frontend/build.sh` (no CDNs, to fit the strict CSP). Commit the rebuilt bundle.

## More admins and meetings in the Palace

The owner (`ADMIN_USERNAME`) can add more admin logins from **👥 Admins** in HQ or the Palace (`/admins`). The page hashes the password and shows the new `PARAGI_USERS` value to paste into Render (it lives in the host settings so it survives redeploys; nothing is saved on the server's disk). There is no sign-up page. Each login is set per person to `team` (money figures masked, no money deck) or `full`. Removing someone, or changing what they see, takes effect on their next click.

In the Palace each person picks a character (saved on their device), sees everyone else walking about with name tags, and can sit at the Boardroom table together. The head of the table is kept for the owner. Sitting down opens the meeting board with who is at the table and a shared **Table talk** chat. Presence and chat live in a small file in the temp folder shared by the gunicorn workers: people drop off 12 seconds after they leave, and chat clears after 24 hours or a restart. All of it is behind the login.
