import { REPORTABLE_ERRORS } from "~constants/report"
import type { EvaluationErrorCode } from "~types/evaluation"
import type { ReportableError } from "~types/report"

export function isReportableError(error: EvaluationErrorCode | null): error is ReportableError {
  return error !== null && (REPORTABLE_ERRORS as readonly string[]).includes(error)
}
