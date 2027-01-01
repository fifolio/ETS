# Appwrite setup

ETS uses [Appwrite](https://appwrite.io) for user accounts and the database. This page describes everything you need to create in your own Appwrite project if you want to self-host ETS or contribute to it.

> **Security model:** all permissions on the database tables are intentionally **empty**. Only the ETS API reads and writes this data, using a secret server API key. Browser clients (the web app and the extension) only handle login and never access the database or storage directly.

Console labels can differ slightly between Appwrite versions. The names, types, and settings below are what matter.

## 1. Project

1. Create a project in the [Appwrite Console](https://cloud.appwrite.io/console).
2. Note your **Project ID** and your **endpoint**, which looks like `https://<REGION>.cloud.appwrite.io/v1`.

## 2. Authentication

- Enable **Email/Password** under the Auth section.
- No other providers are required.

## 3. Database

Create a database with the ID `ets`. Then create the tables below. Leave table permissions empty.

### Table `cvs`

Stores one parsed CV per user.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID of the owner |
| `fileName` | Varchar, size 255 | No | Original file name |
| `text` | Text | Yes | CV text extracted from the PDF |
CV PDFs are not stored. The file is read in memory, its text is extracted, and the file is discarded.

Indexes:

| Index | Type | Column |
|---|---|---|
| `userId_unique` | Unique | `userId` |

The unique index guarantees one CV per user.

### Table `evaluations`

Stores the history of smash-or-pass results. The full job post text is intentionally **not** stored.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID of the owner |
| `jobUrl` | Text | No | Page that was evaluated |
| `urlHash` | Varchar, size 64 | No | Hash of the page URL |
| `jobTitle` | Varchar, size 255 | No | Job title, if detected |
| `verdict` | Enum: `smash`, `pass` | Yes | Result of the analysis |
| `score` | Integer, min 0, max 100 | Yes | Match score |
| `resultJson` | Text | Yes | Full `MatchResult` response as JSON |
| `wordCount` | Integer, min 0 | Yes | Number of words in the analyzed job post |
| `minutesSaved` | Float | No | Minutes saved by the evaluation (default 0) |
| `cashEquivalent` | Float | No | Cash equivalent of the time saved (default 0) |
| `host` | Varchar, size 100 | No | Lowercase job-board host, such as `bayt.com` |
| `matchRatio` | Float, min 0, max 1 | No | Share of the job's listed skills matched by the CV |
| `action` | Enum: `applied`, `skipped` | No | The user's action on this evaluated job |

Indexes:

| Index | Type | Column |
|---|---|---|
| `userId_key` | Key | `userId` |
| `userId_urlHash` | Unique | `userId`, `urlHash` |
| `userId_verdict` | Key | `userId`, `verdict` |
| `userId_action` | Key | `userId`, `action` |
| `userId_host` | Key | `userId`, `host` |
| `jobTitle_fulltext` | Fulltext | `jobTitle` |

A page evaluated twice by the same user returns the stored result and counts once.

### Table `usage_stats`

Stores aggregate usage totals per user. Use the user's Appwrite account ID as the row ID.

| Column | Type | Required | Notes |
|---|---|---|---|
| `evaluationCount` | Integer, min 0 | No | Total evaluations (default 0) |
| `wordsTotal` | Integer, min 0 | No | Total words analyzed (default 0) |
| `minutesTotal` | Float | No | Total minutes saved (default 0) |
| `cashTotal` | Float | No | Total cash equivalent (default 0) |

`GET /stats/totals` is public, cached for 24h, and sums `usage_stats`.

### Table `extensions`

Stores browser extension installations registered to a user. Leave table permissions empty.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID of the owner |
| `installId` | Varchar, size 64 | Yes | Random ID for this browser installation |
| `browser` | Varchar, size 50 | Yes | Browser name |
| `browserVersion` | Varchar, size 50 | No | Browser version |
| `os` | Varchar, size 50 | No | Operating system |
| `extensionVersion` | Varchar, size 20 | No | Extension version |
| `installedAt` | Datetime | Yes | When the install first registered |
| `lastUsedAt` | Datetime | Yes | Last time the extension was used |
| `evaluationCount` | Integer, min 0 | No | Evaluations attributed to this installation (default 0) |

Indexes:

| Index | Type | Columns |
|---|---|---|
| `userId_installId_unique` | Unique | `userId`, `installId` |

`installedAt` is set when the install first registers. Registrations are self-reported: the registry is an activity record, not proof of authenticity. `/analyze` refuses an unregistered install ID.

### Table `job_boards`

Stores the job boards available for users to select. Leave table permissions empty.

| Column | Type | Required | Notes |
|---|---|---|---|
| Row ID | Varchar, size 64 | Yes | Stable board slug, such as `linkedin` |
| `name` | Varchar, size 255 | Yes | Name shown to users |
| `url` | Varchar, size 2048 | Yes | Main URL allowed for the board |
| `isDefault` | Boolean | No | Default board for plans that cannot choose; set on exactly one active board |
| `isActive` | Boolean | No | Whether the board is available (default true) |

`POST /analyze` requires `job_url` and refuses pages outside the user's active boards.

### Table `job_board_suggestions`

Stores user-submitted job boards for review. Leave table permissions empty.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Who suggested it |
| `name` | Varchar, size 100 | Yes | |
| `url` | Varchar, size 500 | Yes | The cleaned main address |
| `urlHash` | Varchar, size 64 | Yes | Hash of the cleaned address |
| `exampleUrl` | Varchar, size 500 | No | A link to one job post |
| `country` | Varchar, size 100 | No | |
| `notes` | Varchar, size 500 | No | |
| `status` | Enum: `pending`, `approved`, `rejected`, `duplicate` | Yes | The API sets `pending` |
| `adminNote` | Varchar, size 500 | No | Your reason, for your own records |

Indexes:

| Index | Type | Columns |
|---|---|---|
| `userId_urlHash` | Unique | `userId`, `urlHash` |
| `userId_status` | Key | `userId`, `status` |

### Table `subscriptions`

Stores one subscription row per user. Use the user's Appwrite account ID as the row ID. The API creates these rows, including for Students users so their monthly credits can be renewed; never add rows by hand.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID |
| `plan` | Enum: `students`, `careershift`, `urgent` | Yes | |
| `status` | Enum: `active`, `expired` | Yes | |
| `cancelAtPeriodEnd` | Boolean | No | Default `false` |
| `providerSubscriptionId` | Varchar, size 64 | No | Whop membership ID |
| `polarCustomerId` | Varchar, size 64 | No | |
| `startedAt` | Datetime | No | |
| `currentPeriodEnd` | Datetime | No | |
| `creditsRenewedAt` | Datetime | No | |
| `renewalReminderSentAt` | Datetime | No | |

Indexes:

| Index | Type | Columns |
|---|---|---|
| `status_currentPeriodEnd` | Key | `status`, `currentPeriodEnd` |
| `providerSubscriptionId_key` | Key | `providerSubscriptionId` |
| `plan_creditsRenewedAt` | Key | `plan`, `creditsRenewedAt` |

The indexes support subscription lookups, the expiry job, and monthly Students credit renewals.

For an existing project, make sure the `plan` enum allows the current values `students`,
`careershift`, and `urgent`. Older projects may still allow `explore`, `nextmove`, and `urgent`;
add the current values before deploying the API. Keep legacy values allowed until any existing
rows using them have been migrated. Otherwise, initializing credits for a new user fails when the
API creates their `students` subscription row.

### Table `credit_balances`

Stores one credit balance row per user. Use the user's Appwrite account ID as the row ID.

| Column | Type | Required | Notes |
|---|---|---|---|
| `subscriptionCredits` | Integer | No | Default `0` |
| `promotionalCredits` | Integer | No | Default `0` |
| `purchasedCredits` | Integer | No | Default `0` |

### Table `credit_ledger`

Stores credit history. Every change adds a row; a negative `amount` means credits were spent.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID |
| `amount` | Integer | Yes | Positive grants credits; negative spends credits |
| `kind` | Enum: `subscription`, `promotional`, `purchased` | Yes | |
| `reason` | Varchar, size 200 | Yes | |
| `refId` | Varchar, size 64 | No | |
| `idempotencyKey` | Varchar, size 100 | No | |

Indexes:

| Index | Type | Columns |
|---|---|---|
| `userId_key` | Key | `userId` |
| `userId_kind` | Key | `userId`, `kind` |
| `userId_amount` | Key | `userId`, `amount` |
| `idempotencyKey_unique` | Unique | `idempotencyKey` |

The unique idempotency key prevents the same payment from granting credits twice.

### Table `payments`

Stores one row per checkout attempt.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID |
| `sku` | Varchar, size 50 | Yes | |
| `polarCheckoutId` | Varchar, size 64 | Yes | |
| `polarOrderId` | Varchar, size 64 | No | |
| `amountCents` | Integer | No | |
| `status` | Enum: `pending`, `completed`, `failed`, `underpaid`, `expired`, `refunded` | Yes | |
| `appliedAt` | Datetime | No | |

Indexes:

| Index | Type | Columns |
|---|---|---|
| `userId_key` | Key | `userId` |
| `userId_status` | Key | `userId`, `status` |
| `userId_sku` | Key | `userId`, `sku` |
| `polarCheckoutId_unique` | Unique | `polarCheckoutId` |
| `polarOrderId_unique` | Unique | `polarOrderId` |

### Table `deleted_emails`

Remembers deleted accounts by a hash of the normalized email address so returning users do
not receive another welcome bonus. Use the email hash as the row ID; the email address itself
is never stored.

| Column | Type | Required | Notes |
|---|---|---|---|
| `nextCreditsAt` | Datetime | Yes | When the account would next receive monthly credits |
| `deletedAt` | Datetime | Yes | Most recent account deletion |
| `deletionCount` | Integer, min 1 | No | Number of times an account with this email was deleted |

No additional indexes are needed; the API looks up records by row ID.

### Table `help_tickets`

Stores support requests and staff replies. Leave table permissions empty.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID; use `anonymous` for visitors |
| `reference` | Varchar, size 12 | Yes | Public ticket reference |
| `email` | Varchar, size 254 | Yes | Address for the support reply |
| `helpType` | Varchar, size 20 | Yes | Help form type |
| `category` | Varchar, size 40 | Yes | Help form category |
| `urgency` | Varchar, size 10 | Yes | Default `normal` |
| `subject` | Varchar, size 120 | Yes | Ticket subject |
| `message` | Varchar, size 5000 | Yes | Ticket message |
| `status` | Enum: `open`, `answered`, `closed` | Yes | Default `open` |
| `staffReply` | Varchar, size 5000 | No | Staff's latest reply |
| `notifiedStatus` | Varchar, size 12 | No | Last status shown to the user; default `open` |
| `isSettled` | Boolean | No | Default `false` |
| `plan` | Varchar, size 20 | No | User plan at submission |
| `userAgent` | Varchar, size 200 | No | Browser or client user agent |
| `attachmentFileId` | Varchar, size 64 | No | File ID in `help_attachments` |
| `attachmentName` | Varchar, size 80 | No | Original attachment name |

Indexes:

| Index | Type | Columns |
|---|---|---|
| `reference_unique` | Unique | `reference` |
| `userId_key` | Key | `userId` |
| `userId_isSettled` | Key | `userId`, `isSettled` |
| `userId_status` | Key | `userId`, `status` |
| `email_key` | Key | `email` |

Index roles are important: only `reference_unique` may be unique. `email_key`,
`userId_key`, `userId_isSettled`, and `userId_status` must remain normal
`Key` indexes. Marking `email` or `userId` as unique prevents one user or email
from having multiple support tickets.

### Storage bucket `help_attachments`

Leave bucket permissions empty and disable file security.

| Setting | Value |
|---|---|
| Maximum file size | 3 MB |
| Allowed file extensions | `png`, `jpg`, `jpeg`, `webp` |

### Account preferences

The app writes these preference keys: `industryId`, `industry`, `jobId`, `role`, `hourlyRateUsd`, `seniority`, `yearsOfExperience`, `currentLocation`, `desiredLocations`, `workArrangements`, `employmentTypes`, `willingToRelocate`, `jobBoardIds`, `theme`, and `language`.
`theme` (light or dark) and `language` (a code from `GET /languages`) are set to light and en at sign-up and changed in Settings.

The API never trusts `hourlyRateUsd` from the preferences: it reads the rate from the jobs table.

### Table `testimonials`

Stores feedback submissions and public testimonial moderation status. Private suggestions and the metrics snapshot are never exposed by the public testimonials endpoint. Leave table permissions empty.

| Column | Type | Required | Notes |
|---|---|---|---|
| `userId` | Varchar, size 64 | Yes | Appwrite account ID of the submitter |
| `quote` | Text | No | Public testimonial text; may be empty for suggestions-only feedback |
| `internalSuggestions` | Text | No | Private suggestions; may be empty |
| `metricsSaved` | Text | No | JSON snapshot of the submitter's usage metrics |
| `displayName` | Varchar, size 255 | No | Name shown with an approved testimonial |
| `role` | Varchar, size 255 | No | Submitter's role, or an empty string if not set |
| `consent` | Boolean | Yes | Whether the submitter consented to public display |
| `status` | Enum: `pending`, `approved` | Yes | New submissions are pending until approved |

Indexes:

| Index | Type | Column |
|---|---|---|
| `userId_unique` | Unique | `userId` |
| `status_key` | Key | `status` |

The unique index prevents a user from submitting feedback more than once. Only approved rows with consent and a non-empty quote are shown publicly.

### Table `Industries`

Stores the industries available in the ETS platform.

| Column | Type | Required | Description |
|---|---|---|---|
| name | Varchar(100) | Yes | Industry display name |

- Row IDs are manually assigned industry slugs.
- Unique index on `name`.
- Public read access.
- No public write access.
- Row security disabled.

Anyone can read this table; only the admin (the Appwrite console or the server) can write.

### Table `Jobs`

Stores job roles and their hourly market rates in USD.

| Column | Type | Required | Description |
|---|---|---|---|
| name | Varchar(100) | Yes | Job title |
| industryId | Varchar(64) | Yes | Related industry's row ID |
| hourlyRateUsd | Float | Yes | Hourly market rate in USD (minimum 0) |
| nameFr | Varchar(255) | Yes | French job title |
| nameEs | Varchar(255) | Yes | Spanish job title |
| nameDe | Varchar(255) | Yes | German job title |
| namePt | Varchar(255) | Yes | Portuguese job title |
| nameIt | Varchar(255) | Yes | Italian job title |
| nameNl | Varchar(255) | Yes | Dutch job title |
| nameTr | Varchar(255) | Yes | Turkish job title |
| nameRu | Varchar(255) | Yes | Russian job title |
| nameUk | Varchar(255) | Yes | Ukrainian job title |
| namePl | Varchar(255) | Yes | Polish job title |
| nameHi | Varchar(255) | Yes | Hindi job title |
| nameBn | Varchar(255) | Yes | Bengali job title |
| nameUr | Varchar(255) | Yes | Urdu job title |
| nameFa | Varchar(255) | Yes | Persian job title |
| nameHe | Varchar(255) | Yes | Hebrew job title |
| nameId | Varchar(255) | Yes | Indonesian job title |
| nameVi | Varchar(255) | Yes | Vietnamese job title |
| nameTh | Varchar(255) | Yes | Thai job title |
| nameZh | Varchar(255) | Yes | Chinese job title |
| nameJa | Varchar(255) | Yes | Japanese job title |
| nameKo | Varchar(255) | Yes | Korean job title |
| nameAr | Varchar(255) | Yes | Arabic job title |

- Unique composite index on `industryId` and `name`.
- Public read access.
- No public write access.
- Row security disabled.
- Each job belongs to an industry through its `industryId` value.
- The public `GET /industries/{industry_id}/jobs` response includes a `localized_names` object
  containing only populated language labels. The web app selects the active language and falls
  back to `name` when that translation is empty.

Anyone can read this table; only the admin (the Appwrite console or the server) can write.

## 4. Server API key

Create a key under **Overview → Integrations → API keys**, named `ets-api`, with only these scopes:

| Scope | Used for |
|---|---|
| `rows.read` | Reading CVs, evaluation history, extension registrations, and job board suggestions |
| `rows.write` | Saving CVs, evaluation results, extension registrations, and job board suggestions |
| `users.read` | List and read user accounts |
| `users.write` | Update user labels, delete expired accounts, and issue session-bound extension JWTs |
| `sessions.write` | Creating the browser extension's login session |

Grant more scopes only if the API reports a missing scope. Treat this key as a secret: it belongs in the root `.env` file only, and must never be committed or used in client-side code.

## 5. Subscription Plans

ETS uses Appwrite user labels to identify each user's subscription plan:

| Plan | Appwrite user label |
|---|---|
| Students | `students` |
| Career Shift | `careershift` |
| Urgent | `urgent` |

The API reads these labels to determine the user's subscription tier and manage plan-specific access and limits.

A user with no subscription label defaults to the Free (`students`) plan.

After feedback is successfully sent, the API sets the `feedbackdone` user label to prevent another submission.

## 7. Platforms

Add a **Web app** platform for each domain that runs the ETS web app. Use only the hostname, with no protocol, port, or slashes.

| Name | Hostname | Used for |
|---|---|---|
| ETS Web (local dev) | `localhost` | Local development |
| ETS Web (production) | your live domain | Deployed web app |

## 6. Environment variables

Set these in the root `.env` file (see `.env.example` for the empty template):

| Variable | Value |
|---|---|
| `APPWRITE_ENDPOINT` | Your endpoint, for example `https://<REGION>.cloud.appwrite.io/v1` |
| `APPWRITE_PROJECT_ID` | Your project ID |
| `APPWRITE_API_KEY` | The server key from step 5 (secret) |
| `APPWRITE_DATABASE_ID` | `ets` |
| `APPWRITE_CVS_TABLE_ID` | `cvs` |
| `APPWRITE_EVALUATIONS_TABLE_ID` | `evaluations` |
| `APPWRITE_INDUSTRIES_TABLE_ID` | `industries` |
| `APPWRITE_JOBS_TABLE_ID` | `jobs` |
| `APPWRITE_TESTIMONIALS_TABLE_ID` | `testimonials` |
| `APPWRITE_EXTENSIONS_TABLE_ID` | `extensions` |
| `APPWRITE_SUGGESTIONS_TABLE_ID` | `job_board_suggestions` |
| `APPWRITE_HELP_TICKETS_TABLE_ID` | `help_tickets` |
| `APPWRITE_HELP_BUCKET_ID` | `help_attachments` |

The web app additionally needs `NEXT_PUBLIC_APPWRITE_ENDPOINT` and `NEXT_PUBLIC_APPWRITE_PROJECT_ID` in `apps/web/.env.local`. Never put the API key in a variable that starts with `NEXT_PUBLIC_`, because those values are sent to the browser.

## How the pieces connect

1. The user signs up and logs in through the web app, and Appwrite creates a session.
2. The client sends a short-lived token (JWT) from that session to the ETS API.
3. The API verifies the token with Appwrite to learn the user's ID.
4. The API reads and writes the user's CV and evaluation history with its secret server key.

## Deleting an account

Deleting an account (the 48-hour cleanup, `DELETE /account`, or a manual deletion in the
console followed by the next cleanup run) removes the user's CV row and file, usage totals,
evaluations, extension registrations, and job board suggestions. Testimonials are kept on purpose:
delete a row by hand in the `testimonials` table if a user asks for it to be erased.