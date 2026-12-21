export type Verdict = "smash" | "pass"
export type FitLevel = "good" | "partial" | "poor" | "unknown"
export type ErrorAction = "retry" | "login" | "dashboard" | "settings" | "reload"

export interface FitAssessment {
  seniority: FitLevel
  location: FitLevel
  work_arrangement: FitLevel
  employment_type: FitLevel
}

export interface Insight {
  title: string
  detail: string
}

/** What /analyze and /evaluations/lookup return. */
export interface EvaluationResult {
  schema_version: number
  verdict: Verdict
  score: number
  summary: string
  matching_skills: string[]
  missing_skills: string[]
  red_flags: string[]
  fit: FitAssessment
  strengths: Insight[]
  gaps: Insight[]
  already_evaluated: boolean
}

export type EvaluationErrorCode =
  | "logged-out"
  | "out-of-credits"
  | "board-not-in-plan"
  | "setup-unfinished"
  | "cannot-read"
  | "reload-needed"
  | "unreachable"
  | "failed"

/** The API's answer for GET /evaluations/lookup. */
export interface EvaluationLookupDto {
  found: boolean
  result: EvaluationResult | null
}

/** What the worker sends back for a lookup. */
export interface LookupData {
  result: EvaluationResult | null
}

/** The error body the API sends (see docs/errors.md). */
export interface ApiErrorBody {
  code?: string
  detail?: unknown
}