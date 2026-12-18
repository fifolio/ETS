# The ETS extension

Plasmo + React + Zustand + TypeScript, Manifest V3. Works in Chrome, Edge and Brave.

## Run it locally

Requirements: Node 20 or newer, and the ETS API running (see the root README).

| Variable (`apps/extension/.env.development`) | Meaning |
|---|---|
| `PLASMO_PUBLIC_API_URL` | The ETS API, for example `http://localhost:8000` |
| `PLASMO_PUBLIC_WEB_URL` | The web app, for example `http://localhost:3000` |
| `PLASMO_PUBLIC_APPWRITE_ENDPOINT` | Your Appwrite endpoint |
| `PLASMO_PUBLIC_APPWRITE_PROJECT_ID` | Your Appwrite project ID |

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

The extension logs in through the ETS API, not directly through Appwrite, because the background
worker runs on its own origin and has no `localStorage`.

| Endpoint | Purpose |
|---|---|
| `POST /extension-auth/login` | Email and password in, session secret and short-lived token out |
| `POST /extension-auth/token` | Session secret in the `X-ETS-Session` header, new token out |
| `POST /extension-auth/logout` | Ends the session |

The token is a normal Appwrite JWT and works as `Authorization: Bearer` on every endpoint. The
session secret is kept in `chrome.storage.local`. The API needs the `sessions.write` and
`users.write` scopes on its Appwrite key (see [appwrite-schema.md](appwrite-schema.md)).
Passwords are never stored or logged.

## Languages

The extension follows the language saved in the user's account and has no language switcher.
Add a language by creating `src/i18n/messages/<code>.ts` (the same keys as `en.ts`) and adding
one line to `src/i18n/messages/index.ts`. Missing keys fall back to English.

## Supported pages

For now LinkedIn, Indeed and Glassdoor (see `matches` in `src/contents`). The job boards enabled
for a user's plan are decided by the API.