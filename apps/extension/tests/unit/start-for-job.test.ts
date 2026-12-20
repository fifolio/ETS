import { beforeEach, describe, expect, it, vi } from "vitest"

import { startForJob } from "~lib/evaluation/start-for-job"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { EvaluationResult } from "~types/evaluation"
import type { JobPageRef } from "~types/job"

const send = vi.hoisted(() => vi.fn())
const wait = vi.hoisted(() => vi.fn())

vi.mock("~lib/messaging/send-to-background", () => ({ sendToBackground: send }))
vi.mock("~lib/jobs/wait-for-job-content", () => ({ waitForJobContent: wait }))
vi.mock("~lib/evaluation/is-job-current", () => ({ isJobCurrent: () => true }))
vi.mock("~lib/async/sleep", () => ({ sleep: () => Promise.resolve() }))

const JOB: JobPageRef = { board: "linkedin", jobId: "1234567", url: "https://www.linkedin.com/jobs/view/1234567/" }
const OTHER: JobPageRef = { board: "linkedin", jobId: "7654321", url: "https://www.linkedin.com/jobs/view/7654321/" }

const RESULT: EvaluationResult = {
  schema_version: 2, verdict: "smash", score: 80, summary: "Good fit.",
  matching_skills: [], missing_skills: [], red_flags: [],
  fit: { seniority: "good", location: "good", work_arrangement: "good", employment_type: "good" },
  strengths: [], gaps: [], already_evaluated: false
}
const CONTENT = { title: "Dev", company: "Acme", text: "Job title: Dev\n\nBuild things.", matched: { title: "", company: "", description: "" } }

interface Setup {
  auto?: boolean
  stored?: EvaluationResult | null
  lookup?: unknown
  analyze?: unknown
}

function setup({ auto = false, stored = null, lookup, analyze = { ok: true, data: RESULT } }: Setup = {}) {
  send.mockImplementation(async (request: { type: string }) => {
    if (request.type === "load-preferences") {
      return { ok: true, data: { language: "en", direction: "ltr", theme: "light", autoEvaluate: auto } }
    }
    if (request.type === "lookup-evaluation") return lookup ?? { ok: true, data: { result: stored } }
    if (request.type === "evaluate-job") return analyze
    return { ok: false, error: "failed" }
  })
  wait.mockResolvedValue(CONTENT)
}

const state = () => useWidgetStore.getState()
const calls = (type: string) => send.mock.calls.filter(([request]) => request.type === type).length

beforeEach(() => {
  send.mockReset()
  wait.mockReset()
  state().showInit()
})

describe("startForJob", () => {
  it("says so when the page is not a job", async () => {
    setup()
    await startForJob(null)
    expect(state().phase).toBe("idle")
  })

  it("shows a stored verdict without reading the page or calling the AI", async () => {
    setup({ stored: { ...RESULT, already_evaluated: true } })
    await startForJob(JOB)
    expect(state().phase).toBe("verdict")
    expect(calls("evaluate-job")).toBe(0)
    expect(wait).not.toHaveBeenCalled()
  })

  it("waits for a click in manual mode", async () => {
    setup()
    await startForJob(JOB)
    expect(state().phase).toBe("ready")
    expect(calls("evaluate-job")).toBe(0)
  })

  it("evaluates by itself in automatic mode", async () => {
    setup({ auto: true })
    await startForJob(JOB)
    expect(state().phase).toBe("verdict")
    expect(state().result?.verdict).toBe("smash")
    expect(calls("evaluate-job")).toBe(1)
  })

  it("shows the reason when the API refuses", async () => {
    setup({ auto: true, analyze: { ok: false, error: "out-of-credits" } })
    await startForJob(JOB)
    expect(state().phase).toBe("error")
    expect(state().error).toBe("out-of-credits")
  })

  it("does not call the AI when the page can't be read", async () => {
    setup({ auto: true })
    wait.mockResolvedValue(null)
    await startForJob(JOB)
    expect(state().error).toBe("cannot-read")
    expect(calls("evaluate-job")).toBe(0)
  })

  it("shows a lookup failure", async () => {
    setup({ lookup: { ok: false, error: "logged-out" } })
    await startForJob(JOB)
    expect(state().error).toBe("logged-out")
  })

  it("ignores the answer about a job the user already left", async () => {
    setup({ stored: RESULT })
    const normal = send.getMockImplementation()!
    let release!: (value: unknown) => void
    let lookupStarted!: () => void
    const lookupStartedPromise = new Promise<void>((resolve) => (lookupStarted = resolve))
    send.mockImplementation((request: { type: string; url?: string }) =>
      request.type === "lookup-evaluation" && request.url === JOB.url
        ? new Promise((resolve) => {
            release = resolve
            lookupStarted()
          })
        : normal(request)
    )

    const first = startForJob(JOB)
    await lookupStartedPromise
    await startForJob(OTHER)
    release({ ok: true, data: { result: { ...RESULT, verdict: "pass", score: 10 } } })
    await first

    expect(state().result?.score).toBe(80)
  })
})