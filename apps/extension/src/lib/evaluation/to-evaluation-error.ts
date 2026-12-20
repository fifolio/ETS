import { EVALUATION_ERROR_CODES } from "~constants/evaluation"
import type { EvaluationErrorCode } from "~types/evaluation"

/** The worker answers with one of our codes; anything else is a plain failure. */
export function toEvaluationError(error: string): EvaluationErrorCode {
  if (error.includes("context invalidated")) return "reload-needed"
  return (EVALUATION_ERROR_CODES as readonly string[]).includes(error) ? (error as EvaluationErrorCode) : "failed"
}