# Credits

A user's credits live in three counters in `credit_balances` (row ID = user ID):
`promotionalCredits`, `subscriptionCredits`, `purchasedCredits`.
Every change is also written to `credit_ledger`, which is the history: a negative amount means
a credit was spent.

Credits are used in this order: monthly allowance, welcome bonus (kind `promotional`), purchased.

- Promotional (bonus) and purchased credits never expire.
- The welcome bonus is 25 credits, granted once per account.
- A grant is applied once per `idempotencyKey` (unique index), so a repeated payment
  notification can't grant twice.
- A refund takes back unspent purchased credits (`revoke_credits`).
- Spending decrements a column atomically with a minimum of 0, so simultaneous requests can't
  spend the same credit twice.
- A new user gets an Students subscription row and 15 credits the first time credits are needed.

## Evaluations

An evaluation costs 1 credit. It is reserved before the AI runs and refunded (with a ledger row) if the
AI fails. A page the user already evaluated returns the stored result and costs nothing. With no
credits, `POST /analyze` answers 402.

Account deletion removes balances, the credit history, and the subscription row. Payment
records and testimonials are kept.

To give credits by hand: `uv run --project apps/api python scripts/grant_credits.py <user-id> <promotional|subscription|purchased> <amount>`

## Returning emails

When an account is deleted, a keyed hash of its normalized email (HMAC-SHA256 with
`EMAIL_HASH_SECRET`, +tags removed, Gmail dots ignored) is stored in `deleted_emails` with the
date its credits would next have come. The email is never stored and the hash can't be
reversed. A new account with a matching email gets no welcome bonus, ever, and its Students
credits start on that date (the maintenance run gives them). Buying a plan is never blocked.
Keep `EMAIL_HASH_SECRET` stable: changing it forgets everyone. To forget one email:
`uv run --project apps/api python scripts/forget_deleted_email.py <email>`. This only stops
re-signups with the same address; mention it in the privacy policy ("we keep a one-way hash of
deleted accounts' emails to prevent abuse of free credits").