import { describe, expect, it } from "vitest"

import { errorFromResponse, isExtensionRemoved } from "~lib/evaluation/error-from-response"
import { toEvaluationError } from "~lib/evaluation/to-evaluation-error"

const response = (status: number, code?: string) => ({ status, ok: false, data: code ? { code } : null })

describe("errorFromResponse", () => {
  it.each([
    [402, "out_of_credits", "out-of-credits"],
    [403, "job_board_not_enabled", "board-not-in-plan"],
    [403, "email_not_verified", "setup-unfinished"],
    [404, "cv_missing", "setup-unfinished"],
    [403, "extension_removed", "setup-unfinished"],
    [502, "ai_failed", "failed"],
    [503, "ai_unavailable", "failed"],
    [401, undefined, "logged-out"],
    [422, undefined, "cannot-read"],
    [500, undefined, "failed"]
  ])("maps %i %s to %s", (status, code, expected) => {
    expect(errorFromResponse(response(status, code))).toBe(expected)
  })

  it("recognises a removed extension only on a 403 with its code", () => {
    expect(isExtensionRemoved(response(403, "extension_removed"))).toBe(true)
    expect(isExtensionRemoved(response(403, "cv_missing"))).toBe(false)
    expect(isExtensionRemoved(response(500, "extension_removed"))).toBe(false)
  })
})

describe("toEvaluationError", () => {
  it("keeps our codes and turns anything else into a failure", () => {
    expect(toEvaluationError("out-of-credits")).toBe("out-of-credits")
    expect(toEvaluationError("something odd")).toBe("failed")
  })

  it("asks for a reload when the extension was updated", () => {
    expect(toEvaluationError("Extension context invalidated.")).toBe("reload-needed")
  })
})