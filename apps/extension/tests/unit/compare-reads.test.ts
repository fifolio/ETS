import { describe, expect, it } from "vitest"

import { compareReads } from "~lib/jobs/compare-reads"

const a = { href: "https://x.com/1", fingerprint: "aa" }

describe("compareReads", () => {
  it("saves the first read", () => expect(compareReads(null, a)).toBe("first"))
  it("sees an address that identifies the jobs", () =>
    expect(compareReads(a, { href: "https://x.com/2", fingerprint: "bb" })).toBe("address"))
  it("sees an address that does not change between jobs", () =>
    expect(compareReads(a, { ...a, fingerprint: "bb" })).toBe("content"))
  it("sees a page that did not finish loading", () =>
    expect(compareReads(a, { ...a, href: "https://x.com/2" })).toBe("reload"))
  it("sees the same job twice", () => expect(compareReads(a, a)).toBe("same"))
})
