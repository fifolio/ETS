# Job search guide

The search guide tells a user **what to type and which filters to pick** on job boards such as LinkedIn or Indeed. It is made from the user's CV and profile preferences with one AI call, shown at the top of the dashboard, and kept until the user asks for a new one.

## What the user sees

- The language the keywords should be typed in (for example "English" or "French").
- The best job title to search, with a copy button.
- Up to 5 alternative titles, each with a copy button.
- Filters: work type, experience level, employment type, locations.
- Extra keywords and short tips.
- Three steps explaining how to use it on a job board.

The explanations (tips, labels) are in the user's interface language. The titles, keywords and locations are in the language of the job market the user wants to work in, because that is what the job boards index.

## Rules

| Situation | What happens | Cost |
| --- | --- | --- |
| First time, with a CV and a target role | The guide is made when the dashboard first asks for it | Free |
| No CV, or no target role yet | Nothing is made; the card explains what is missing | Free |
| The CV or preferences changed | The old guide stays visible and is marked **stale**. It is never regenerated automatically | Free |
| The user presses **Update** on a stale guide | A new guide is made and saved | 1 credit |
| **Update** pressed when the guide is already up to date | The guide is returned unchanged | Free |
| The AI call or the save fails during an update | The credit is refunded and the refund is logged | Free |
| Not enough credits | The API answers 402; the button is disabled and a top-up button is shown | Free |

Saving preferences is always free and always works. There is no refresh rate limit; credits are the control.

A guide is **stale** when its fingerprint no longer matches. The fingerprint is a SHA-256 of the CV text and the preferences text the AI reads, so changing the theme or the language does not make it stale.

## API

Both endpoints need a logged-in user.

### `GET /search-guide`

Reads the user's guide. It makes the first guide for free when there is none and the user has a CV and a target role. Otherwise it only reads.

### `POST /search-guide/update`

Makes a new guide when the current one is stale, and charges 1 credit. Charging happens before the AI call; a failure refunds it. Errors follow the same pattern as `/analyze`: `402 OUT_OF_CREDITS`, `503 AI_UNAVAILABLE` (no model reachable), `502 AI_FAILED` (the call or the save failed).

### Response (both endpoints)

```json
{
  "status": "needs_cv | needs_profile | ready | stale",
  "guide": {
    "main_title": "Machine Learning Engineer",
    "alternative_titles": ["AI Engineer", "Data Scientist"],
    "extra_keywords": ["PyTorch", "NLP"],
    "keyword_language": "English",
    "work_arrangements": ["remote", "hybrid"],
    "locations": ["Tunis", "Remote"],
    "experience_levels": ["entry"],
    "employment_types": ["full_time"],
    "tips": ["..."]
  },
  "update_cost": 1,
  "generated_at": "2026-12-30T10:00:00Z"
}
```

`guide` is `null` for `needs_cv` and `needs_profile`. Filter values are codes, not text; the web translates them.

| Field | Allowed codes |
| --- | --- |
| `work_arrangements` | `remote`, `hybrid`, `on_site` |
| `experience_levels` | `internship`, `entry`, `mid`, `senior`, `lead`, `executive` |
| `employment_types` | `full_time`, `part_time`, `contract`, `freelance`, `internship`, `temporary` |

### Limits on the model output

Set in `apps/api/app/constants/search_guide.py` and enforced after the AI answers:

| Constant | Value |
| --- | --- |
| `SEARCH_GUIDE_UPDATE_CREDITS` | 1 |
| `MAX_ALTERNATIVE_TITLES` | 5 |
| `MAX_EXTRA_KEYWORDS` | 8 |
| `MAX_LOCATIONS` | 5 |
| `MAX_TIPS` | 4 |
| `MAX_CV_CHARS` | 12000 (the CV text sent to the model is cut here) |

The output is de-duplicated, trimmed and capped. A guide without a main title is rejected.

## Setup

1. **Table.** Create the Appwrite table `search_guides`:

   | Column | Type |
   | --- | --- |
   | `userId` | string, size 36, required |
   | `fingerprint` | string, size 64, required |
   | `guide` | string, size 16000, required (the guide as JSON) |
   | `generatedCount` | integer, required |
   | `generatedAt` | datetime, required |

   Add a **unique index on `userId`**: it keeps one row per user, and the first-guide code relies on it when two requests arrive together.
2. **Config.** Add `appwrite_search_guides_table_id` to `app/core/config.py` and `APPWRITE_SEARCH_GUIDES_TABLE_ID` to the root `.env`.
3. **Router.** `app/main.py` includes `search_guide.router`.

## How it works

1. `GET /search-guide` reads the stored row and the user's CV and preferences, computes the fingerprint, and decides the state (`needs_cv`, `needs_profile`, `missing`, `ready`, `stale`).
2. In the `missing` state it makes the first guide for free. If two requests arrive together, the unique index rejects one create and that request reads the winner's row.
3. `generate_search_guide` builds a LangChain chain: the system prompt, then the CV and preferences, then `ChatGroq` at temperature 0 with structured output (`SearchGuideDraft`). It tries `groq_model`, then `groq_fallback_model`.
4. `tidy_search_guide` cleans the draft, and `save_search_guide` creates or updates the row.
5. `update_search_guide` reserves the credit first, generates, saves, and refunds on any failure.

### Where the code is

API (`apps/api/app`):

| Path | Role |
| --- | --- |
| `routers/search_guide.py` | the two endpoints |
| `services/search_guide/` | one function per file: fingerprint, tidy, decide state, build inputs, generate, read, save, make first, update, convert to output |
| `chains/build_search_guide_chain.py` | the model call |
| `prompts/search_guide_prompt.py` | the system prompt |
| `schemas/search_guide_*.py` | the model draft, the stored row, the response |
| `types/` | `stored_search_guide.py`, `search_guide_inputs.py` |
| `constants/search_guide.py` | limits and credit reasons |

Web (`apps/web/src`):

| Path | Role |
| --- | --- |
| `components/dashboard/search-guide-card.tsx` | the card and its states |
| `components/dashboard/search-guide-body.tsx` | the guide content |
| `components/dashboard/search-guide-update.tsx` | stale banner and update button |
| `components/dashboard/search-guide-how-to.tsx` | the three steps |
| `components/dashboard/copy-button.tsx`, `guide-row.tsx` | small parts |
| `hooks/use-search-guide.ts` | loading, updating, 402 handling |
| `services/search-guide/` | the two API calls |
| `constants/search-guide.ts` | cost shown in the form note, code-to-text maps |
| `lib/search-guide/` | `translate-codes.ts`, `can-afford-update.ts` |
| `types/search-guide.ts` | response types |

The card reloads when the user's profile, the onboarding status or the billing version changes. After a successful update it bumps the billing store so the credits card refreshes.

The profile form (`components/profile/profile-form.tsx`) shows a note that saving is free, the first guide is free and each update costs 1 credit. It shows on the dashboard and in the onboarding profile step.

## Text and translations

All static text is in the English catalog under `app.dashboard.searchGuide.*`, plus `profile.searchGuideNote` and `app.errors.loadSearchGuide`. Filter codes have their own keys under `workArrangement`, `experience` and `employment`. Other languages are translated by copying the English file.

## Changing it

- **Change the price:** edit `SEARCH_GUIDE_UPDATE_CREDITS` in the API. The web shows `update_cost` from the API on the update button. The form note uses `SEARCH_GUIDE_UPDATE_COST` in `apps/web/src/constants/search-guide.ts`; change both.
- **Add a filter option** (for example a new employment type): add the code to the draft schema's allowed values and the prompt, then add a label to the matching map in `constants/search-guide.ts` and a key in `en.ts`. An unknown code is shown as it is, so nothing breaks while the label is missing.
- **Change the advice:** edit `prompts/search_guide_prompt.py`. The only placeholder is `{language}`, the language of the explanations.

## Tests

`apps/api/tests/unit/` covers the fingerprint, the tidy rules and the state decision. The AI call, the Appwrite reads and writes and the credit charge are checked by hand:

1. Open `/docs`, call `GET /search-guide` with a verified account that has a CV and a role. It returns `ready` and credits do not change.
2. Change a preference and call it again. It returns `stale`.
3. Call `POST /search-guide/update`. Credits drop by 1 and the history shows "Search guide update".
4. Call update again. Nothing is charged.
5. With 0 credits and a stale guide, update returns 402.