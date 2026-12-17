# Theme and language preferences

Users choose a theme (light or dark) and a language in Settings. Both are saved in the Appwrite
account preferences (`theme`, `language`). Users can edit their own preferences, so the API
never trusts them as they are.

## Account preference fields

- `autoEvaluate` (boolean, default `false`): `true` makes the extension evaluate every job page it opens after a short, cancellable countdown. Anything other than the boolean `true` means manual. Set in Settings under Extensions. Automatic mode spends one credit per new job page.

## Languages

The list lives in `apps/api/app/constants/languages.py` and is public at `GET /languages`.
Each language has a `translated` flag. While it is false, people who choose the language still
see English (the fallback). When a translation ships, flip the flag for that language.

## For the extension

`GET /preferences` (logged in) returns:

- `theme`: light or dark
- `language`: what the user chose
- `effective_language`: what to display, which is the choice when it is translated and English otherwise
- `direction`: ltr or rtl, for the effective language
- `auto_evaluate`: boolean, defaults to `false`

Unknown values are replaced by the defaults (light, English).

## The web app

The theme is applied by setting the page's `color-scheme`. The web app loads the message dictionary
for the selected language and falls back to English for missing translations. The browser extension
currently remains English-only.

## What the AI receives

Each evaluation sends the CV and, when set, these preferences: target role, industry, seniority,
years of experience, current location, desired locations, work arrangements, employment types,
and willingness to relocate. They are cleaned (80 characters per value, no line breaks, 8 items
per list) and put under their own header with rules telling the model to judge fit, not skill.
Hourly rate, internal IDs, and account settings are never sent. The text lives in
`apps/api/app/prompts/candidate_profile_prompt.py`. Locations are personal data sent to the
AI provider together with the CV: mention it in the privacy policy.