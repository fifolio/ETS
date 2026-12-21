import type { ErrorAction, EvaluationErrorCode } from "~types/evaluation"
import type { EvaluationPhase } from "~types/widget"

export const COUNTDOWN_SECONDS = 3
export const COUNTDOWN_TICK_MS = 1_000
/** After this long without an answer, the message moves on to "Evaluating your match...". */
export const EVALUATING_AFTER_MS = 2_000

export const EVALUATION_ERROR_CODES: readonly EvaluationErrorCode[] = [
  "logged-out", "out-of-credits", "board-not-in-plan", "setup-unfinished",
  "cannot-read", "reload-needed", "unreachable", "failed"
]

/** Phases where the Init Circle's light runs. */
export const BUSY_PHASES: ReadonlySet<EvaluationPhase> = new Set([
  "init", "collecting", "analyzing", "evaluating"
])

/** Phases where a click on the status does something. */
export const CLICKABLE_PHASES: ReadonlySet<EvaluationPhase> = new Set(["ready", "countdown", "error"])

/** The API's error `code` (docs/errors.md) as an extension message. */
export const ERROR_BY_API_CODE: Record<string, EvaluationErrorCode> = {
  out_of_credits: "out-of-credits",
  job_board_not_enabled: "board-not-in-plan",
  email_not_verified: "setup-unfinished",
  cv_missing: "setup-unfinished",
  extension_removed: "setup-unfinished",
  ai_unavailable: "failed",
  ai_failed: "failed"
}

/** Used when the answer has no `code`. */
export const ERROR_BY_STATUS: Record<number, EvaluationErrorCode> = {
  401: "logged-out",
  402: "out-of-credits",
  422: "cannot-read"
}

/** What a click on each error message does. */
export const ERROR_ACTION: Record<EvaluationErrorCode, ErrorAction> = {
  "logged-out": "login",
  "out-of-credits": "dashboard",
  "board-not-in-plan": "settings",
  "setup-unfinished": "dashboard",
  "cannot-read": "retry",
  "reload-needed": "reload",
  unreachable: "retry",
  failed: "retry"
}

/** Errors the user can fix with a click: shown in amber instead of red. */
export const ATTENTION_ERRORS: ReadonlySet<EvaluationErrorCode> = new Set([
  "logged-out", "out-of-credits", "board-not-in-plan", "setup-unfinished"
])