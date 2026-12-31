import { describe, expect, it } from "vitest"

import { REPORT_PROGRESS_TTL_MS } from "~constants/report"
import { currentStep } from "~lib/report/current-step"
import { emptyProgress } from "~lib/report/empty-progress"
import { isReportableError } from "~lib/report/is-reportable-error"
import { markAway } from "~lib/report/mark-away"
import { pruneProgress } from "~lib/report/prune-progress"
import { removeProgress } from "~lib/report/remove-progress"
import { reportErrorKey } from "~lib/report/report-error-key"
import { upsertProgress } from "~lib/report/upsert-progress"

const NOW = 1_000_000

describe("which report step shows", () => {
  it("starts with the reload", () => {
    expect(currentStep(emptyProgress(NOW))).toBe("reload")
  })

  it("moves to the back and forth once the page was reloaded", () => {
    expect(currentStep({ ...emptyProgress(NOW), reloaded: true })).toBe("switch")
  })

  it("stays on the back and forth while the user has not opened another job", () => {
    expect(currentStep({ ...emptyProgress(NOW), reloaded: true, switchState: "waiting" })).toBe("switch")
  })

  it("moves to the report once the user opened another job and came back", () => {
    expect(currentStep({ ...emptyProgress(NOW), reloaded: true, switchState: "away" })).toBe("send")
  })

  it("shows the ticket code once the report was sent, whatever came before", () => {
    expect(currentStep({ ...emptyProgress(NOW), reference: "HT-ABC234" })).toBe("sent")
  })
})

describe("saving what the user tried", () => {
  it("creates and merges progress for one job", () => {
    const first = upsertProgress({}, "bayt:1", { reloaded: true }, NOW)
    const second = upsertProgress(first, "bayt:1", { switchState: "waiting" }, NOW + 5)
    expect(second["bayt:1"]).toEqual({ reloaded: true, switchState: "waiting", reference: null, updatedAt: NOW + 5 })
  })

  it("keeps jobs apart", () => {
    const map = upsertProgress(upsertProgress({}, "a:1", { reloaded: true }, NOW), "b:2", {}, NOW)
    expect(map["a:1"].reloaded).toBe(true)
    expect(map["b:2"].reloaded).toBe(false)
  })

  it("forgets old progress and keeps only the newest ones", () => {
    let map = upsertProgress({}, "old:1", { reloaded: true }, NOW)
    expect(pruneProgress(map, NOW + REPORT_PROGRESS_TTL_MS + 1)).toEqual({})
    for (let index = 0; index < 15; index += 1) map = upsertProgress(map, `job:${index}`, {}, NOW + index)
    expect(Object.keys(map)).toHaveLength(10)
    expect(map["job:14"]).toBeDefined()
    expect(map["job:0"]).toBeUndefined()
  })

  it("removes one job", () => {
    const map = upsertProgress(upsertProgress({}, "a:1", {}, NOW), "b:2", {}, NOW)
    expect(Object.keys(removeProgress(map, "a:1"))).toEqual(["b:2"])
  })
})

describe("opening another job", () => {
  const waiting = upsertProgress({}, "bayt:1", { reloaded: true, switchState: "waiting" }, NOW)

  it("completes the step of the job that waited", () => {
    expect(markAway(waiting, "bayt:2", NOW + 1)["bayt:1"].switchState).toBe("away")
  })

  it("does nothing while the user is still on the same job", () => {
    expect(markAway(waiting, "bayt:1", NOW + 1)["bayt:1"].switchState).toBe("waiting")
  })

  it("does not touch jobs that are not waiting", () => {
    const map = upsertProgress({}, "bayt:1", { reloaded: true }, NOW)
    expect(markAway(map, "bayt:2", NOW + 1)["bayt:1"].switchState).toBe("none")
  })
})

describe("which errors can be reported", () => {
  it("allows the ones a report can help with", () => {
    expect(isReportableError("cannot-read")).toBe(true)
    expect(isReportableError("failed")).toBe(true)
  })

  it("refuses the ones the user fixes alone, or that stop a report being sent", () => {
    for (const error of ["logged-out", "out-of-credits", "board-not-in-plan", "setup-unfinished", "reload-needed", "unreachable"] as const) {
      expect(isReportableError(error)).toBe(false)
    }
    expect(isReportableError(null)).toBe(false)
  })
})

describe("the message for a failed send", () => {
  it("has a message for each known failure and a fallback", () => {
    expect(reportErrorKey("report-limit")).toBe("ext.report.error.limit")
    expect(reportErrorKey("logged-out")).toBe("ext.report.error.loggedOut")
    expect(reportErrorKey("unreachable")).toBe("ext.report.error.unreachable")
    expect(reportErrorKey("anything else")).toBe("ext.report.error.failed")
  })
})
