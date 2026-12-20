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
| Glassdoor | the `/job-listing/...?jl=<id>` page, or `https://<host>/job-listing/j?jl=<id>` from a search page |

Sites such as LinkedIn change the page without reloading it, so the address is checked every
500 ms.

**Reading.** `src/constants/job-selectors.ts` lists, per board, the CSS selectors for the title, the
company and the description. The first match wins. If no description is found, nothing is read and
no credit is used. A text is accepted only when it differs from the previous job's text and is
the same on two reads in a row, so a job that is still loading is never mixed with the old one.

**When a board changes its layout.** Run `npm run dev`, open a job page, click the toolbar icon
and use the Developer tools panel (dev builds only). It shows the detected job and the text that was
read. If the read fails, it lists how many elements each selector matched. Fix the selectors in
`job-selectors.ts`.

Tests: `npm test`.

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

## Languages

The extension follows the language saved in the user's account and has no language switcher.
Add a language by creating `src/i18n/messages/<code>.ts` (the same keys as `en.ts`) and adding
one line to `src/i18n/messages/index.ts`. Missing keys fall back to English.

## Supported pages

For now LinkedIn, Indeed and Glassdoor (see `matches` in `src/contents`). The job boards enabled
for a user's plan are decided by the API.