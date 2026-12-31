import type { ReportableError } from "~types/report"

export const OPEN_REPORT_EVENT = "ets:open-report"

export const REPORT_CONTEXT_KEY = "ets.report.context"
export const REPORT_PROGRESS_KEY = "ets.report.progress"

export const REPORTABLE_ERRORS: readonly ReportableError[] = ["cannot-read", "failed"]

/** Progress older than this is forgotten: the page or the board may have changed since. */
export const REPORT_PROGRESS_TTL_MS = 2 * 60 * 60 * 1000
export const MAX_REPORT_PROGRESS = 10

export const REPORT_STEP_COUNT = 3
