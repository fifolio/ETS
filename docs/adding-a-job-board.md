# Adding a job board

This guide covers the full process for adding a job board to ETS: recognizing its pages,
extracting a stable job identity, testing it, and optionally adding it to the Appwrite database.
Most boards use the generic page reader, so a new board usually needs configuration and tests
rather than a new parser.

## 1. Research the board

Before changing code, find the board's main URL and inspect several real job posts. Record:

- The exact host or hosts used by job pages.
- The URL shapes for individual jobs, including any alternate routes.
- Which part of the URL uniquely identifies a job.
- At least one real job URL and one page that must not be mistaken for a job (such as a search
  or category page).
- Whether the job page exposes a `JobPosting` structured-data block or needs CSS selectors.

Prefer stable identifiers over titles or slugs when the site provides them. Avoid matching a
whole site if job pages only live under a specific path.

## 2. Add the board to the registry

Add one object to the array in
[`apps/extension/src/constants/job-boards.json`](../apps/extension/src/constants/job-boards.json).
Use a unique, lowercase `id`; it is also the database row ID and the key used by the seed script.

```json
{
  "id": "arc",
  "name": "Arc",
  "status": "unverified",
  "hosts": ["arc.dev/remote-jobs"],
  "address": "^/remote-jobs/(?:details|j)/[^?#/]+-([a-z0-9]{8,12})/?(?:[?#]|$)"
}
```

The Arc host entry deliberately includes `/remote-jobs`: only that path and paths below it on
`arc.dev` match. A bare host such as `"arc.dev"` also matches subdomains and every path on that
host. A host entry with a path matches the exact host and path boundary.

### Address patterns

`address` is a regular-expression source matched against the URL path, query, and fragment. The
first non-empty capture group is the job ID. Anchor the expression so it does not identify a
search page or a partial slug by accident. JSON strings require backslashes to be escaped; for
example, write `"\\d+"` in JSON to match digits.

In the Arc example, both `/remote-jobs/j/...-q95b5v3ogk` and
`/remote-jobs/details/...-q95b5v3ogk` yield the ID `q95b5v3ogk`. The `(?:[?#]|$)` ending allows
optional trailing slashes, query strings, and fragments without including them in the ID.

If different routes carry the same job ID, consider a `canonical` template so ETS stores one
address for that job regardless of which route was opened:

```json
"canonical": "/job/{id}"
```

If the URL does not identify a job but the page content does, use `"identity": "content"` instead
of an address-based ID. Only use this for boards where the page can change jobs without changing
its URL. See existing board definitions for examples of optional fields such as `keepParams`,
`keepHash`, `canonical`, and `selectors`.

## 3. Configure page reading only if needed

The generic reader first uses a page's `JobPosting` structured data. If that is unavailable, it
can use the main page text when a valid job address was recognized. This is often enough to try a
new board without adding selectors.

If the board needs CSS selectors, add `title`, `company`, and `description` selector arrays to its
registry entry. Selectors are tried in order; the first useful match wins. The description must
contain enough text to pass the reader's minimum-length check. If a board needs specialized
parsing or its layout changes dynamically in a way the generic reader cannot handle, follow the
existing custom parser patterns in `apps/extension/src/lib/jobs/` rather than adding fragile
site-specific assumptions to the generic reader.

Test selectors against a real job page and make sure they identify the job description, not
navigation, recommendations, or the whole page. Missing title or company may be filled from
structured data, but the description must be readable for an evaluation to proceed.

## 4. Add address tests

Add a sample to `SAMPLES` in
[`apps/extension/tests/unit/board-addresses.test.ts`](../apps/extension/tests/unit/board-addresses.test.ts).
Each row contains the board ID, a real job URL, and the expected extracted job ID:

```ts
["arc", "https://arc.dev/remote-jobs/j/viso-trust-senior-software-engineer-ai-platform-and-infrastructure-q95b5v3ogk", "q95b5v3ogk"],
```

Also add non-job URLs to `NOT_JOBS` when there are important routes to exclude, such as a board's
search or category page. This guards against broad patterns that accidentally treat listings as
individual jobs.

Run the focused test from the extension directory:

```sh
cd apps/extension
npm test -- --run tests/unit/board-addresses.test.ts
```

The test checks board detection and job ID extraction, as well as the existing canonical-address
and registry-pattern checks. If the board needs selectors or custom parsing, add focused tests
for that behavior too. A passing URL test does not by itself verify that the page's job text can be
read.

## 5. Add the database seed URL

The registry is used by the extension; the database separately controls whether users can select
the board. Add the board's main URL to the `URLS` map in
[`scripts/seed-job-boards.mjs`](../scripts/seed-job-boards.mjs), using the exact same ID:

```js
arc: "https://arc.dev/remote-jobs",
```

The seed script derives each row's ID, name, and hosts from the registry. Its current plan policy
is defined near the top of the script: IDs in `FREE_BOARDS` receive `students`, and other boards
receive `PREMIUM_PLAN` (`urgent`). Check that policy before seeding; coordinate a code change if
the new board should use a different tier.

If you have permission to seed the intended development or staging database and have configured
the required Appwrite variables in the root `.env`, preview and apply the seed with:

```sh
node --env-file=.env scripts/seed-job-boards.mjs --dry
node --env-file=.env scripts/seed-job-boards.mjs
```

The dry run does not connect to Appwrite or write anything. It prints the candidate rows for the
entire registry, not only rows that are missing from the database, so use the `rowId`, URL, and
plan columns to check the new entry. The normal run creates missing rows and updates host lists
for existing rows; it does not overwrite existing names or plans. Never run it against a
production database unless that change is authorized.

See [`job-boards.md`](job-boards.md) for how board rows, access tiers, and user suggestions work.

## 6. Verify before opening a pull request

- [ ] The registry ID is unique, and the host entry covers the real job-page URL.
- [ ] The address pattern extracts the expected stable ID and does not match non-job pages.
- [ ] The page can be read on a real job post; selectors are added only when necessary.
- [ ] The focused board-address test passes (and any page-reading tests pass).
- [ ] The seed URL exists and uses the same ID, if the board should be added to the database.
- [ ] The board remains `"unverified"` until it has been checked against the live site; update it
      to `"verified"` only after confirming the integration works there.
