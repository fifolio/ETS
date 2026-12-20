import { authorizedRequest } from "~lib/auth/authorized-request"
import { errorFromResponse } from "~lib/evaluation/error-from-response"
import { failure } from "~lib/messaging/failure"
import type { EvaluationLookupDto, LookupData } from "~types/evaluation"
import type { BackgroundResponse } from "~types/messages"

export async function handleLookupEvaluation(url: string): Promise<BackgroundResponse<LookupData>> {
  try {
    const result = await authorizedRequest<EvaluationLookupDto>(
      `/evaluations/lookup?url=${encodeURIComponent(url)}`
    )
    if (result === null) return failure("logged-out")
    if (result.ok && result.data) return { ok: true, data: { result: result.data.result } }
    return failure(errorFromResponse(result))
  } catch {
    return failure("unreachable")
  }
}