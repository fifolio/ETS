import { authorizedRequest } from "~lib/auth/authorized-request"
import { reregister } from "~lib/auth/reregister"
import { errorFromResponse, isExtensionRemoved } from "~lib/evaluation/error-from-response"
import { failure } from "~lib/messaging/failure"
import type { EvaluationResult } from "~types/evaluation"
import type { BackgroundResponse, EvaluateJobRequest } from "~types/messages"

interface AnalyzeBody {
  job_text: string
  job_url: string
  job_title: string | null
}

function analyze(body: AnalyzeBody) {
  return authorizedRequest<EvaluationResult>("/analyze", { method: "POST", body })
}

export async function handleEvaluateJob(request: EvaluateJobRequest): Promise<BackgroundResponse<EvaluationResult>> {
  const body: AnalyzeBody = {
    job_text: request.jobText,
    job_url: request.jobUrl,
    job_title: request.jobTitle || null
  }
  try {
    let result = await analyze(body)
    // The API forgot this install (for example it was removed in the web app): register it again, once.
    if (result && isExtensionRemoved(result) && (await reregister())) result = await analyze(body)

    if (result === null) return failure("logged-out")
    if (result.ok && result.data) return { ok: true, data: result.data }
    return failure(errorFromResponse(result))
  } catch {
    return failure("unreachable")
  }
}