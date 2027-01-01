# Dashboard analytics

`GET /analytics?period=7d|30d|90d|all` (default `30d`) returns the five numbers on the dashboard.
It is read-only: no AI call and no credit. The user must be signed in with a verified email.

## The five numbers

| Field | How it is calculated |
|---|---|
| `jobs_analyzed` | Number of evaluations in the period. |
| `skill_match_percent` | For each job: matching skills / (matching + missing skills). The number is the average of those ratios, as a percent. Jobs that list no skills are left out of this average only. `null` when no job has skills. |
| `actioned_rate_percent` | Jobs the user marked **applied** or **skipped**, divided by jobs analyzed. `null` with no jobs. |
| `minutes_saved` | Sum of the reading time saved per evaluation (same value shown elsewhere in the app). |
| `cash_saved` | Sum of the money saved per evaluation, stored in USD and converted to the user's currency (`currency`, `currency_symbol`). |
| `average_score` | Mean compatibility score. `null` with no jobs. |

## Period

`7d`, `30d` and `90d` count back from now, using the evaluation's creation date. `all` has no date filter.

## Limits

- One call reads at most the 2000 newest evaluations of the period (about 20 storage calls for a heavy user).
  When there are more, `truncated` is `true` and the oldest are left out.
- Old evaluations need the `matchRatio` column filled
- No daily quota is applied or counted here.

## Code

`app/services/analytics/`: one function per file. `summarize_evaluations` and `to_analytics_out` are pure and unit-tested.
