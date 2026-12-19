# The evaluation result

`POST /analyze` returns the result below. The same JSON is saved with each evaluation.

| Field | Meaning |
|---|---|
| `schema_version` | `2` for the full result, `1` for evaluations saved before the details existed |
| `verdict` | `smash` (worth applying to) or `pass`. Derived from `score`, never chosen by the model |
| `score` | 0 to 100: how well the CV fits the job's real requirements |
| `summary` | Two short sentences |
| `matching_skills`, `missing_skills` | Up to 12 skill names each |
| `red_flags` | Up to 5 unrealistic or suspicious things in the post |
| `fit` | `seniority`, `location`, `work_arrangement`, `employment_type`: each `good`, `partial`, `poor` or `unknown` |
| `strengths`, `gaps` | Up to 4 each: a short `title` and a one-sentence `detail` |

## The verdict rule

`smash` when `score >= 75`, otherwise `pass` (`SMASH_MIN_SCORE` in `app/constants/match_result.py`).
The model only writes the score, so the score and the verdict can never contradict each other.

## Versioning

New fields are added with defaults, so results saved earlier keep loading. An evaluation saved
before version 2 has empty `strengths` and `gaps` and `unknown` fit values.

## Looking up a stored result

`GET /evaluations/lookup?url=<job page address>` returns `{"found": false}` or
`{"found": true, "result": {...}}`, where `result` is the stored evaluation with
`already_evaluated: true`. It never calls the AI and never uses a credit. The address is matched
like in `/analyze`: tracking parameters and a trailing slash are ignored.