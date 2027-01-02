# Public site stats

`GET /stats/totals` is public. It feeds the four boxes on the landing page.

## What it returns

The totals (`total_users`, `total_evaluations`, `total_minutes_saved`, `total_hours_saved`,
`total_cash_saved_usd`) and a `change` object:

| Field | Meaning |
|---|---|
| `change.day` | The last full day (UTC) the growth was measured over. |
| `change.users`, `.evaluations`, `.hours_saved`, `.cash_saved_usd` | `amount`: how much the total grew during that day. `percent`: that growth as a percent of the total at the start of the day. `null` when that total was 0. |

`change` is `null` until there are snapshots of two days in a row. We never stretch several days into "one day".
"Users" are seekers who evaluated at least once.

## How it scales

Every public read costs the same at 10 users or 10 million.

- **Counters.** The `site_counters` table has one row (`global`) with users, evaluations, minutes and cash.
  Saving an evaluation adds to them atomically, like the per-user `usage_stats` row. Reading the totals is one read.
- **Boards.** The `site_breakdown` table has one row per job board with its evaluation count.
- **Deleting an account** subtracts that user's share, after its rows are really deleted, so a retry can't subtract twice.
  Counter updates never raise: they can never block an evaluation or a deletion.
- **Snapshots.** Once a day the first request saves the counters into `site_snapshots` (row id = the day).
  Growth during yesterday = today's snapshot minus yesterday's snapshot.
- **Caching.** The answer is cached in memory for `SITE_TOTALS_CACHE_SECONDS`, with a `Cache-Control` header.

If nobody opens the site on a given day, that day has no snapshot, and `change` stays `null` until two
days in a row exist again. A daily ping (for example a GitHub Actions cron calling this endpoint
shortly after midnight UTC) avoids the gap.

## If a counter drifts

A failed counter update is logged and skipped, so a counter can be slightly off after an outage.
Recompute everything from the source tables (best when the site is quiet):

    uv run python -m app.services.stats.rebuild_site_counters --dry   # show what would change
    uv run python -m app.services.stats.rebuild_site_counters

The rebuild reads every usage and evaluation row, so run it by hand, not on a schedule.
