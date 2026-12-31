import { beforeEach, describe, expect, it, vi } from "vitest"

import { handleSendPageReport } from "~background/handlers/send-page-report"
import { authorizedRequest } from "~lib/auth/authorized-request"
import type { SendPageReportRequest } from "~types/messages"

vi.mock("~lib/auth/authorized-request", () => ({ authorizedRequest: vi.fn() }))
const request = vi.mocked(authorizedRequest)

const REPORT: SendPageReportRequest = {
  type: "send-page-report",
  boardId: "bayt",
  pageUrl: "https://www.bayt.com/en/tn/jobs/dev-1/",
  error: "cannot-read",
  reloaded: true,
  openedAnotherJob: false
}

beforeEach(() => {
  request.mockReset()
  vi.stubGlobal("chrome", { runtime: { getManifest: () => ({ version: "9.9.9" }) } })
})

describe("sending a page report", () => {
  it("posts the fixed fields and returns the ticket code", async () => {
    request.mockResolvedValue({ status: 201, ok: true, data: { reference: "HT-ABC234", status: "open", email: "a@b.c" } })
    expect(await handleSendPageReport(REPORT)).toEqual({ ok: true, data: { reference: "HT-ABC234" } })
    expect(request).toHaveBeenCalledWith("/page-reports", {
      method: "POST",
      body: {
        board_id: "bayt",
        page_url: "https://www.bayt.com/en/tn/jobs/dev-1/",
        error: "cannot-read",
        extension_version: "9.9.9",
        reloaded: true,
        opened_another_job: false
      }
    })
  })

  it("says the user is logged out", async () => {
    request.mockResolvedValue(null)
    expect(await handleSendPageReport(REPORT)).toEqual({ ok: false, error: "logged-out" })
  })

  it("says the user sent too many reports", async () => {
    request.mockResolvedValue({ status: 429, ok: false, data: null })
    expect(await handleSendPageReport(REPORT)).toEqual({ ok: false, error: "report-limit" })
  })

  it("fails plainly on other API errors", async () => {
    request.mockResolvedValue({ status: 422, ok: false, data: null })
    expect(await handleSendPageReport(REPORT)).toEqual({ ok: false, error: "failed" })
  })

  it("says the API can't be reached", async () => {
    request.mockRejectedValue(new Error("network"))
    expect(await handleSendPageReport(REPORT)).toEqual({ ok: false, error: "unreachable" })
  })
})
