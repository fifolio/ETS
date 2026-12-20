import { ERROR_BY_API_CODE, ERROR_BY_STATUS } from "~constants/evaluation"
import type { ApiResult } from "~types/api"
import type { ApiErrorBody, EvaluationErrorCode } from "~types/evaluation"

function codeOf(result: ApiResult<unknown>): string | undefined {
  return (result.data as ApiErrorBody | null)?.code
}

export function isExtensionRemoved(result: ApiResult<unknown>): boolean {
  return result.status === 403 && codeOf(result) === "extension_removed"
}

/** The message code for a failed API answer: the API's own code first, then the status. */
export function errorFromResponse(result: ApiResult<unknown>): EvaluationErrorCode {
  const code = codeOf(result)
  return (code && ERROR_BY_API_CODE[code]) || ERROR_BY_STATUS[result.status] || "failed"
}