import { beforeEach, describe, expect, it, vi } from "vitest"

import { handleEvaluateJob } from "~background/handlers/evaluate-job"
import type { EvaluationResult } from "~types/evaluation"
import type { EvaluateJobRequest } from "~types/messages"

const authorizedRequest = vi.hoisted(() => vi.fn())
const reregister = vi.hoisted(() => vi.fn())

vi.mock("~lib/auth/authorized-request", () => ({ authorizedRequest }))
vi.mock("~lib/auth/reregister", () => ({ reregister }))

const REQUEST: EvaluateJobRequest = {
  type: "evaluate-job",
  jobUrl: "https://www.linkedin.com/jobs/view/1234567/",
  jobTitle: "",
  jobText: "Job description"
}

const RESULT: EvaluationResult = {
  schema_version: 2,
  verdict: "smash",
  score: 80,
  summary: "Good fit.",
  matching_skills: [],
  missing_skills: [],
  red_flags: [],
  fit: { seniority: "good", location: "good", work_arrangement: "good", employment_type: "good" },
  strengths: [],
  gaps: [],
  already_evaluated: false
}

beforeEach(() => {
  authorizedRequest.mockReset()
  reregister.mockReset()
  reregister.mockResolvedValue(false)
})

describe("handleEvaluateJob", () => {
  it("sends a normalized request and returns the evaluation", async () => {
    authorizedRequest.mockResolvedValue({ status: 200, ok: true, data: RESULT })

    await expect(handleEvaluateJob(REQUEST)).resolves.toEqual({ ok: true, data: RESULT })
    expect(authorizedRequest).toHaveBeenCalledWith("/analyze", {
      method: "POST",
      body: {
        job_text: "Job description",
        job_url: REQUEST.jobUrl,
        job_title: null
      }
    })
  })

  it("reports logged-out when the API returns an unauthorized response", async () => {
    authorizedRequest.mockResolvedValue({ status: 401, ok: false, data: null })

    await expect(handleEvaluateJob(REQUEST)).resolves.toEqual({ ok: false, error: "logged-out" })
  })

  it("retries after restoring a removed extension", async () => {
    authorizedRequest
      .mockResolvedValueOnce({
        status: 403,
        ok: false,
        data: { code: "extension_removed" }
      })
      .mockResolvedValueOnce({ status: 200, ok: true, data: RESULT })
    reregister.mockResolvedValue(true)

    await expect(handleEvaluateJob(REQUEST)).resolves.toEqual({ ok: true, data: RESULT })
    expect(reregister).toHaveBeenCalledOnce()
    expect(authorizedRequest).toHaveBeenCalledTimes(2)
  })

  it("reports unreachable when the request throws", async () => {
    authorizedRequest.mockRejectedValue(new Error("network error"))

    await expect(handleEvaluateJob(REQUEST)).resolves.toEqual({ ok: false, error: "unreachable" })
  })
})