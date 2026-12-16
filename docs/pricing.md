# Pricing and credits

Owned by the API: `app/constants/plans.py`, `app/constants/topups.py`, `app/constants/credits.py`.
The web app reads the plans and the top-up rules from `GET /plans`. It never has its own copy.

| Plan | Price | Monthly credits |
|---|---|---|
| Students | free | 15 |
| Career Shift | $7 / month | 150 |
| Urgent | $14 / month | 300 |

Every account gets a one-time welcome bonus of 25 credits, whatever the plan. It is never
granted again (unique key `welcome:<user>`), and upgrades, downgrades, and renewals never grant
it.

## Top-ups (same on every plan)

$1.00 = 8 credits, in $0.25 steps (2 credits each), from $3.00 to $50.00. Credits are
calculated from the amount (`cents / 25 * 2`), and the server prices every top-up.

## How credits behave

- Order of use: monthly allowance, then welcome bonus, then purchased credits.
- The monthly allowance resets each billing period and does not roll over. An upgrade replaces
  the leftover with the new allowance; it never stacks.
- Welcome bonus and purchased credits do not expire.
- Top-ups never change the plan or unlock plan features.
- Each grant is applied once per unique key, so repeated notifications can't grant twice.

## Money (estimates: verify)

`uv run --project apps/api python scripts/pricing_report.py` prints cost per credit, fees,
AI cost, margin, and the AI break-even cost for every product. The assumptions at the top of
the script are Whop's card fee (2.7% + $0.30, plus $0.03 for 3D Secure and $0.07 for Radar)
and an AI cost of $0.002 per credit. A subscription credit costs $0.047, a top-up credit
$0.125 (2.7x). The $3 minimum loses about 16% to fees (`TOPUP_MIN_CENTS`).

## Time saved (an estimate)

One evaluation saves, on average, 5 minutes of reading: a 600-word posting at 0.5 seconds per word
(`apps/api/app/constants/time_saved.py`). Time saved = credits / credits per evaluation x minutes per
evaluation. The API serves the numbers in `GET /plans` (`time_saved`); the web app only multiplies.
Plan cards show it per month, and the top-up page shows it for the selected credits.

## Currency display

Every price in the app is defined and charged in USD. The web app shows an estimate in the
user's currency (`user.prefs.currency`) using `rate_from_usd` from `GET /currencies`, with the
real USD charge next to it ("about TND 21.70 / month (charged $7.00 USD)"). The rates are fixed
numbers in the `currencies` table, so they are approximations: refresh them when they drift.
If the currency or its rate is missing, or the request fails, prices show in USD only. The
top-up slider, its limits, and the payment history stay in USD on purpose. `formatCash` (the
dashboard's rounded money figures) is a separate function and is unchanged.