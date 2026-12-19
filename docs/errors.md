# API errors

Every error has a human-readable `detail`. Some also have a machine-readable `code`, for clients
that must tell apart errors that share a status.

| Status | `code` | Meaning |
|---|---|---|
| 402 | `out_of_credits` | No credits left for a new evaluation |
| 403 | `email_not_verified` | The account's email isn't verified yet |
| 403 | `extension_removed` | This install was removed from the account: log in again |
| 403 | `job_board_not_enabled` | The page's job board isn't included in the user's plan |
| 404 | `cv_missing` | The user hasn't uploaded a CV |
| 502 | `ai_failed` | The AI model failed on both the main and the fallback model |
| 503 | `ai_unavailable` | The AI service isn't configured |

Other errors (401, 422, 429, 502 from storage) have a `detail` only.

## Authentication

| Endpoint or area | Status | `code` | Detail |
|---|---|---|---|
| Protected endpoints | 401 | - | `Invalid or missing token.` with `WWW-Authenticate: Bearer` |
| Verified-user endpoints | 403 | `email_not_verified` | `Verify your email first.` |

The 401 response is shared by protected endpoints that cannot find or validate a bearer token.

## `/analyze`

| Status | `code` | Detail |
|---|---|---|
| 401 | - | Missing or invalid bearer token |
| 403 | `email_not_verified` | `Verify your email first.` |
| 403 | `extension_removed` | `This extension was removed from your account. Log in again.` |
| 403 | `job_board_not_enabled` | `This job board isn't enabled for your account. Check Settings, Job boards.` |
| 404 | `cv_missing` | `Upload your CV before evaluating a job.` |
| 422 | - | Invalid request payload |
| 502 | `ai_failed` | `The AI model failed to respond. Please try again.` |
| 502 | - | The storage service failed |
| 503 | `ai_unavailable` | `The AI service is unavailable.` |
| 503 | - | The service is not configured |

### 402: Out of credits

| Status | `code` | Meaning | Detail |
|---|---|---|---|
| 402 | `out_of_credits` | No credits left for a new evaluation | `You are out of credits. Buy a top-up or upgrade your plan.` |

## `/evaluations/lookup`

| Status | `code` | Detail |
|---|---|---|
| 401 | - | Missing or invalid bearer token |
| 403 | `email_not_verified` | `Verify your email first.` |
| 502 | - | The storage service failed |
| 422 | - | Missing or invalid `url` query parameter |

## `/cv`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `POST /cv` | 401 | - | Missing or invalid bearer token |
| `POST /cv` | 403 | `email_not_verified` | `Verify your email first.` |
| `POST /cv` | 413 | - | `The CV file is larger than 5 MB.` |
| `POST /cv` | 422 | - | `The CV did not pass validation.` with a `problems` list |
| `GET /cv` | 404 | - | `No CV uploaded yet.` |
| `DELETE /cv` | 404 | - | `No CV uploaded yet.` |
| `/cv` shared | 502 | - | The storage service failed |
| `/cv` shared | 503 | - | The service is not configured |

CV validation problems include unreadable or password-protected PDFs, PDFs over the page
limit, PDFs with no readable text, missing required CV sections, and account-name or
account-email mismatches.

## `/extension-auth`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `POST /extension-auth/login` | 401 | - | `Wrong email or password.` |
| `POST /extension-auth/login` | 403 | - | `This account can't log in.` |
| `POST /extension-auth/login` | 429 | - | `Too many attempts. Try again later.` |
| `POST /extension-auth/login` | 502 | - | `The login service failed. Please try again.` |
| `POST /extension-auth/token` | 401 | - | Missing session secret: `Log in again.` |
| `POST /extension-auth/token` | 401 | - | Invalid or expired session: `Log in again.` |
| `POST /extension-auth/token` | 502 | - | `The login service failed.` |
| `POST /extension-auth/logout` | 401 | - | Missing session secret: `Log in again.` |
| `/extension-auth` shared | 502 | - | `The login service failed.` |

Logout succeeds even if the session has already ended.

## `/extensions`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `POST /extensions` | 401 | - | Missing or invalid bearer token |
| `POST /extensions` | 403 | `email_not_verified` | `Verify your email first.` |
| `DELETE /extensions/{extension_id}` | 404 | - | `Extension not found.` |
| `/extensions` shared | 502 | - | The storage service failed |
| `/extensions` shared | 503 | - | The service is not configured |

For `/analyze`, a registered install that no longer belongs to the account returns
`403` with `extension_removed`.

## `/account`

| Status | `code` | Detail |
|---|---|---|
| 401 | - | Missing or invalid bearer token |
| 409 | - | `Cancel your subscription before deleting your account or it would keep renewing.` |
| 502 | - | The storage service failed |
| 503 | - | The service is not configured |

## `/onboarding/status`

| Status | `code` | Detail |
|---|---|---|
| 401 | - | Missing or invalid bearer token |
| 502 | - | The storage service failed |
| 503 | - | The service is not configured |

This endpoint does not require a verified email.

## `/subscription`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `POST /subscription/checkout` | 400 | - | Invalid top-up amount or unknown/invalid purchase |
| `POST /subscription/checkout` | 401 | - | Missing or invalid bearer token |
| `POST /subscription/checkout` | 403 | `email_not_verified` | `Verify your email first.` |
| `POST /subscription/checkout` | 502 | - | `The payment service failed. Please try again.` |
| `POST /subscription/checkout` | 503 | - | `Payments are not available yet.` |
| `POST /subscription/cancel` | 400 | - | `You have no paid subscription to cancel.` |
| `POST /subscription/cancel` | 502 | - | `The payment service failed. Please try again.` |
| `POST /subscription/cancel` | 503 | - | `Payments are not available yet.` |
| `GET /subscription/manage-url` | 404 | - | `You have no paid subscription.` |
| `GET /subscription/manage-url` | 404 | - | `The billing page isn't available.` |
| `GET /subscription/manage-url` | 502 | - | `The payment service failed. Please try again.` |
| `GET /subscription/manage-url` | 503 | - | `Payments are not available yet.` |

Top-up validation can return:

- `Choose an amount for the top-up.`
- `Amounts can't have fractions of a cent.`
- `Choose an amount between $<minimum> and $<maximum>.`
- `Amounts go up in steps of $<step>.`
- `Unknown product.`

## `/payments` and `/credits`

| Area | Status | `code` | Detail |
|---|---|---|---|
| `/payments`, `/credits`, `/credits/history` | 401 | - | Missing or invalid bearer token |
| `/payments`, `/credits`, `/credits/history` | 403 | `email_not_verified` | `Verify your email first.` |
| `/credits`, `/credits/history` | 502 | - | The storage service failed |
| `/payments` | 502 | - | The storage service failed |
| Paginated endpoints | 422 | - | Invalid `page`, `kind`, `change`, `status`, or `product` query parameter |

## `/feedback`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `POST /feedback` | 403 | `email_not_verified` | `Verify your email first.` |
| `POST /feedback` | 403 | - | Feedback is not available until the configured day and evaluation thresholds are met |
| `POST /feedback` | 409 | - | `You already sent your feedback.` |
| `/feedback` shared | 401 | - | Missing or invalid bearer token |
| `/feedback` shared | 502 | - | The storage service failed |
| `/feedback` shared | 503 | - | The service is not configured |

## `/job-board-suggestions`

| Status | `code` | Detail |
|---|---|---|
| 401 | - | Missing or invalid bearer token |
| 403 | `email_not_verified` | `Verify your email first.` |
| 409 | - | The board is already supported |
| 409 | - | This user already suggested the board |
| 422 | - | Invalid board name, web address, or example link |
| 429 | - | Today's suggestion limit was reached |
| 429 | - | Several suggestions are waiting for review |
| 502 | - | The storage service failed |

## `/job-boards`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `/job-boards/mine` | 401 | - | Missing or invalid bearer token |
| `/job-boards/mine` | 403 | `email_not_verified` | `Verify your email first.` |
| `/job-boards/mine` | 502 | - | The storage service failed |

`/job-boards/public` and the catalog endpoints use their storage responses and do not
define additional route-specific errors.

## `/help`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `POST /help/tickets` | 401 | - | Missing or invalid bearer token |
| `POST /help/tickets` or public ticket | 413 | - | `The attached image is larger than 3 MB.` |
| `POST /help/tickets` or public ticket | 422 | - | Invalid help type, category, urgency, subject, message, email, or attachment |
| `POST /help/tickets` or public ticket | 429 | - | The per-day or open-ticket limit was reached |
| `GET /help/tickets` | 401 | - | Missing or invalid bearer token |
| `/help` shared | 502 | - | The storage service failed |

Public help requests use the same 413, 422, and 429 validation rules, but do not
require authentication.

## `/notifications`

| Endpoint | Status | `code` | Detail |
|---|---|---|---|
| `/notifications*` | 401 | - | Missing or invalid bearer token |
| `POST /notifications/account-event` | 409 | - | `Your email isn't verified yet.` |
| `POST /notifications/account-event` | 409 | - | `No recent password change was found.` |
| `POST /notifications/account-event` | 422 | - | `Unknown account event.` |
| `/notifications*` | 502 | - | The storage service failed |

## `/internal`

These routes are hidden from public API documentation and require the cleanup token.

| Status | `code` | Detail |
|---|---|---|
| 401 | - | `Invalid cleanup token.` |
| 503 | - | `The cleanup is disabled.` |
| 502 | - | The storage service failed |
| 503 | - | The service is not configured |

## `/webhooks/whop`

This route is hidden from public API documentation and is for Whop, not browser clients.

| Status | `code` | Detail |
|---|---|---|
| 400 | - | `Invalid webhook.` |
| 502 | - | The storage service failed |
| 503 | - | The service is not configured |

## Shared infrastructure errors

| Status | `code` | Detail |
|---|---|---|
| 401 | - | Missing or invalid token |
| 422 | - | Invalid FastAPI/Pydantic request payload or query parameter |
| 429 | - | Too many attempts or too many requests |
| 502 | - | `The storage service failed. Please try again.` |
| 502 | - | `The login service failed. Please try again.` |
| 502 | - | `The payment service failed. Please try again.` |
| 503 | - | `The service is not configured.` |
| 503 | - | `The service is not configured` |
