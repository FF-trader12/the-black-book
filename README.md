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
| `SECRET_KEY` | Long random string; Render can generate it |
| `<BIZ>_FEED_URL` | HTTPS URL of a business's JSON feed (`FIBY`, `BETTING`, `WEBLY`, `FIVERR`) |
| `<BIZ>_FEED_TOKEN` | Optional read-only token, sent as `Authorization: Bearer …` |
| `<BIZ>_LINKS` | Optional quick links: `Label|https://…,Label 2|https://…` |
| `PARAGI_STALE_HOURS` | Hours before data is marked stale (default 36) |
| `PARAGI_DEMO` | `1` shows clearly labelled sample numbers, for previews only |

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
  "links": [ { "label": "fibytrades.com", "url": "https://fibytrades.com" } ]
}
```

Only these fields are read. Links must be `https://`.

## Develop

```bash
pip install -r requirements-dev.txt
PARAGI_DEMO=1 PARAGI_INSECURE_COOKIES=1 ADMIN_PASSWORD=dev python app.py   # http://localhost:10000
pytest -q
```

The old *Black Book of Memes* bot this repo used to hold is in git history at commit `533ce51`.
