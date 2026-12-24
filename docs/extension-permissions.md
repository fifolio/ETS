# Extension permissions

ETS asks for the smallest set of permissions it needs. A test
(`apps/extension/src/manifest.test.ts`) fails if this list grows by accident.

## Permissions

| Permission | Why |
| --- | --- |
| `storage` | Keeps your session, your preferences (language, theme, automatic mode) and the install id in the browser. |

## Site access

| Access | Why |
| --- | --- |
| Job boards (`linkedin.com`, `indeed.com`, `glassdoor.com`) | The content script reads the job post you are viewing and shows the ETS widget. It runs only on these sites. |
| The ETS API host | The background worker sends the job text to the ETS API to compare it with your CV. Pages never call the API directly. |

## What the extension does not do

- It does not read pages outside the supported job boards.
- It does not use `tabs`, `history`, `cookies` or `<all_urls>`.
- It sends the text of a job post only when you evaluate it (manually, or automatically if you turned automatic mode on).
- It does not run remote code. All code ships in the package.

## Adding a job board

Add its address to the `matches` of both content scripts and to this table, in the same
commit. The guard test checks that both content scripts list the same sites.