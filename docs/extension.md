# The ETS extension

Plasmo + React + Zustand + TypeScript, Manifest V3. Works in Chrome, Edge and Brave.

## Run it locally

Requirements: Node 20 or newer, and the ETS API running (see the root README).

| Variable (`apps/extension/.env.development`) | Meaning |
|---|---|
| `PLASMO_PUBLIC_API_URL` | The ETS API, for example `http://localhost:8000` |
| `PLASMO_PUBLIC_WEB_URL` | The web app, for example `http://localhost:3000` |

These values end up inside the built extension, so never put a secret in them.

    cd apps/extension
    npm install
    npm run dev

Then open `chrome://extensions`, turn on Developer mode, choose "Load unpacked" and pick
`apps/extension/build/chrome-mv3-dev`. The API address must also be listed under
`host_permissions` in `package.json`.

Developing in a GitHub Codespace? Chrome runs on your own computer, so run the extension build
there, and forward the ports so `localhost:8000` reaches the Codespace:
`gh codespace ports forward 8000:8000 3000:3000`.

## Layout (`apps/extension/src`)

| Folder | Holds |
|---|---|
| `background/` | The service worker: the only place that talks to the API |
| `contents/` | Scripts injected into job pages (the widget and the dialog), each in its own shadow root |
| `stores/` | Zustand stores (`widget`, `dialog`, `locale`) |
| `i18n/` | The engine and one file per language under `messages/` |
| `lib/` | The API client and the messaging helpers |
| `types/`, `constants/`, `hooks/` | Shared types, constants and React hooks |

Imports use the `~` alias, which points to `src`. All types live in `types/`.

## How the parts talk

- Pages never call the API. A content script sends a message to the background worker
  (`chrome.runtime.sendMessage`), and the worker calls the API and answers.
- Clicking the toolbar icon sends `toggle-dialog` to the page, which opens the dialog. Where the
  extension doesn't run (a new tab, `chrome://` pages), the web app opens instead.

## Login

The extension logs in through the ETS API.

| Endpoint | Purpose |
|---|---|
| `POST /extension-auth/login` | Email and password in, session secret and short-lived token out |
| `POST /extension-auth/token` | Session secret in the `X-ETS-Session` header, new token out |
| `POST /extension-auth/logout` | Ends the session |

The token is a normal Appwrite JWT and works as `Authorization: Bearer` on every endpoint. The
session secret is kept in `chrome.storage.local`. The API needs the `sessions.write` and
`users.write` scopes on its Appwrite key (see [appwrite-schema.md](appwrite-schema.md)).
Passwords are never stored or logged.

### What the extension stores

| Where | What |
|---|---|
| `chrome.storage.local` | A random install ID (made once), and the session secret, the email and whether the install is registered |
| Memory of the background worker | The short-lived token, replaced automatically before it expires |

After the first login the worker calls `POST /extensions` with the install ID, the browser name and
version, the OS and the extension version. This completes the extension step of the web app's
setup and makes the install appear under Settings, Extensions. Registration is repeated each time
the dialog opens until it succeeds, for example once the user has verified their email. Brave
reports itself as Chrome to extensions, so it is registered as Chrome.

## Reading job pages

The extension only reads a page that is a single job. It never sends a page it can't identify.

**Detection.** `src/lib/jobs` turns the page address into the job's board and ID, and a
canonical address, so the same job always has the same address whatever search it was opened from:

| Board | Canonical address |
|---|---|
| LinkedIn | `https://www.linkedin.com/jobs/view/<id>/` (from the path, or `currentJobId` on search pages) |
| Indeed | `https://<host>/viewjob?jk=<id>` (from `jk`, or `vjk` on search pages) |
| Glassdoor | the `/job-listing/...?jl=<id>` page; search pages use the displayed job's ID when available, or a content fingerprint when the page keeps a static URL |

Sites such as LinkedIn and Glassdoor change the page without reloading it, so the address or
displayed Glassdoor job content is checked every 500 ms.

**Reading.** `src/constants/job-selectors.ts` lists, per board, the CSS selectors for the title, the
company and the description. The first match wins. If no description is found, nothing is read and
no credit is used. A text is accepted only when it differs from the previous job's text and is
the same on two reads in a row, so a job that is still loading is never mixed with the old one.

**When a board changes its layout.** Run `npm run dev`, open a job page, click the toolbar icon
and use the Developer tools panel (dev builds only). It shows the detected job and the text that was
read. If the read fails, it lists how many elements each selector matched. Fix the selectors in
`job-selectors.ts`.

Tests: `npm test`.

## Evaluating

The widget's state machine is `src/stores/widget/widget-store.ts`; the flow that drives it is
`src/lib/evaluation/`. It starts again for every job the user opens (and when they click an error).

| Phase | Shown | Next |
|---|---|---|
| `init` | nothing | the first job check |
| `idle` | Open a job post to evaluate | the user opens a job |
| `collecting` | Collecting data... | stored verdict, `ready` or `countdown` |
| `ready` | Click to evaluate | click: read and analyze (manual mode) |
| `countdown` | Evaluating in 3... | read and analyze, or `ready` if the user clicks (automatic mode) |
| `analyzing`, `evaluating` | Analyzing the job... / Evaluating your match... | `verdict` or `error` |
| `verdict` | APPLY or PASS | the user opens another job |
| `error` | a short message | a click restarts the flow |

1. `GET /evaluations/lookup` first. A stored verdict is shown at once: free, no AI.
2. Otherwise manual mode waits for a click and automatic mode counts down 3 seconds. The mode is
   re-read on every job change, so a change in the web app applies at once.
3. The page is read with the stale-text guard (see Reading job pages). If it can't be read,
   nothing is sent and no credit is used.
4. `POST /analyze` with the canonical address, the title and the text, plus the install ID.

Each run has a number. Opening another job makes every answer of the old run ignored.

All API calls are made by the worker, which turns the API's error `code` (docs/errors.md) into one
of: `logged-out`, `out-of-credits`, `board-not-in-plan`, `setup-unfinished`, `cannot-read`,
`reload-needed`, `unreachable`, `failed`. If `/analyze` answers `extension_removed`, the worker
registers the install again and retries once.

### Reporting a page problem

Logged-in users can send `POST /page-reports` for `cannot-read` or `failed` errors:

```json
{
  "board_id": "bayt",
  "page_url": "https://www.bayt.com/en/tn/jobs/dev-123/?token=x#apply",
  "error": "cannot-read",
  "extension_version": "0.1.0",
  "reloaded": true,
  "opened_another_job": false
}
```

Only these fixed fields are accepted. A successful response is `201`:

```json
{
  "reference": "HT-7K3M9Q",
  "status": "open",
  "email": "..."
}
```

The response `reference` is the help-ticket code and is the code the dialog should show. The API
opens a normal problem ticket in the `The browser extension` category, using the account email for
replies. The subject is `Page report: <board_id> (<error>)`, and the message includes the board,
clean page address, error, extension version, and whether reload or another-job actions were tried.

Only the host and path of `page_url` are kept: the query string and hash are dropped. The API also
sends no page text, CV, or free-form text. The normal help-ticket limits apply: 3 tickets per user
per day and 5 open at once. Limits return `429`; unsupported errors or invalid fixed fields return
`422`; authentication failures return `401`.

## The widget

`src/contents/ets-widget.tsx` shows up to three circles at the bottom left of a job page, built
from `src/components/widget/`:

- **Init Circle**: the ETS logo. Opens the web dashboard.
- **Verdict Circle**: the message for the current phase (see Evaluating). APPLY or PASS when done.
  It is also the button: click to evaluate, to cancel a countdown, or to act on an error.
- **Reasoning Circle** ("Why?"): after a verdict, opens the **Reasoning Box** above the circles:
  match percentage, summary, the four fit rows, matching and missing skills, strengths, gaps and
  red flags. The box closes with the circle, Esc, or when another job opens.

What a click on an error does (`ERROR_ACTION` in `src/constants/evaluation.ts`): log in opens
the dialog, credit, plan and setup problems open the web dashboard, a stale page reloads, and
anything else tries again.

The widget and the dialog are separate content scripts that share the page's `window`, so they
talk with page events (`src/constants/page-events.ts`): the widget asks the dialog to open, and
the dialog announces a login or logout so the widget evaluates again.

### Styling

The widget's CSS is in `src/styles/` (`tokens.css` for colours, sizes and the light and dark themes,
`circles.css`, `box.css`, `motion.css`). `src/lib/widget/get-widget-style.ts` injects it into the
widget's shadow root, and `.ets-root` resets inherited styles so a job site's CSS can't change it.

- **Themes:** the account's theme is set as `data-theme` on `.ets-root`. To change a colour, edit its
  variable in `tokens.css`, in both themes.
- **Right to left:** the circles stay at the bottom left. The text and the Reasoning Box get `dir`
  from the account's language, and the box uses logical properties (`border-inline-start`).
- **Motion:** every animation is in `motion.css`. With the system's "reduce motion" setting on,
  animations are cut to nothing and the busy light becomes a static coloured ring.
- **Colour rules:** `toneForState` colours the Verdict Circle, `scoreTone` colours the gauge (green from
  60, the API's apply threshold).

The dialog has its own stylesheet (`styles/dialog.css`) that shares `tokens.css` with the widget. The Init Circle opens the dialog.

### Selector lab (development builds)

Boards change their layout, and some (LinkedIn) generate their class names, so selectors need
regular maintenance. The Selector lab, in the Developer tools of the dialog, finds the right ones.
It works on any job board, listed or not.

1. Open a job and click **Capture this job**.
2. Open a different job on the same board (close the dialog with Esc, click another job, wait for
   it to load) and click **Compare with the captured job**.

The extension compares the two pages in the browser and prints a compact outline of only the
elements whose text changed: the job's title, company and description with their wrapper tags.
Menus, footers and ads are left out. It also lists which part of the address changed between the
two jobs, which is the job ID. The first capture is kept in `chrome.storage.local`, so it survives
a full page reload.

To add a board, run the lab on it, then add its selectors to `src/constants/job-selectors.ts`
and its address rule to `src/lib/jobs`.

## Preferences

After login, and each time the dialog opens, the worker reads `GET /preferences` and keeps a copy
in `chrome.storage.local` (removed on logout), so the last known values work if the API can't be
reached. The extension uses:

| Value | Rule |
|---|---|
| Language | The account language, only if `src/i18n/messages` has a file for it; otherwise English |
| Direction | Right to left only for `ar`, `fa`, `he` and `ur` when that language is in use |
| Theme | `dark` or `light` (applied by the design step) |
| Evaluation mode | `autoEvaluate`: only the boolean `true` means automatic, everything else is manual |

The mode is chosen in the web app under Settings, Extensions. The extension has no settings of its own.

## Account section

The dialog loads account status and usage with `GET /account/summary` and saves preference changes
with `PATCH /preferences`, both through the background worker. After a successful save, the dialog
announces the `ets:preferences-changed` page event so the widget can refresh its preferences.

## Languages

The extension follows the language saved in the user's account and has no language switcher.
Add a language by creating `src/i18n/messages/<code>.ts` (the same keys as `en.ts`) and adding
one line to `src/i18n/messages/index.ts`. Missing keys fall back to English.

## Supported pages

For now LinkedIn, Indeed and Glassdoor (see `matches` in `src/contents`). The job boards enabled
for a user's plan are decided by the API.