import { describe, expect, it } from "vitest"

import { diffUrls } from "~lib/lab/diff-urls"

describe("diffUrls", () => {
  it("finds the query parameter that identifies the job", () => {
    const hints = diffUrls(
      "https://www.linkedin.com/jobs/search/?currentJobId=111111111&keywords=dev",
      "https://www.linkedin.com/jobs/search/?currentJobId=222222222&keywords=dev"
    )
    expect(hints).toEqual(['query "currentJobId": "111111111" -> "222222222"'])
  })

  it("finds the path segment that identifies the job", () => {
    const hints = diffUrls("https://example.com/jobs/view/111", "https://example.com/jobs/view/222")
    expect(hints).toEqual(['path segment 3: "111" -> "222"'])
  })

  it("returns nothing for an invalid address", () => {
    expect(diffUrls("nope", "https://example.com")).toEqual([])
  })
})