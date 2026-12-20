import { describe, expect, it } from "vitest"

import { MAX_JOB_TEXT_LENGTH } from "~constants/job-reading"
import { cleanJobText } from "~lib/jobs/clean-job-text"
import { composeJobText } from "~lib/jobs/compose-job-text"

describe("cleanJobText", () => {
  it("collapses spaces and blank lines", () => {
    expect(cleanJobText("  Hello\u00a0 world \n\n\n\nNext\t\tline  ")).toBe("Hello world\n\nNext line")
  })

  it("cuts a very long text", () => {
    expect(cleanJobText("a".repeat(MAX_JOB_TEXT_LENGTH + 500))).toHaveLength(MAX_JOB_TEXT_LENGTH)
  })
})

describe("composeJobText", () => {
  it("puts the title and the company before the description", () => {
    expect(composeJobText("Dev", "Acme", "Build things.")).toBe(
      "Job title: Dev\nCompany: Acme\n\nBuild things."
    )
  })

  it("leaves out what is missing", () => {
    expect(composeJobText("", "", "Build things.")).toBe("Build things.")
  })
})