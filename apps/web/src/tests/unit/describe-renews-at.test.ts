import { describe, expect, it } from "vitest";

import { describeRenewsAt } from "@/lib/credits/describe-renews-at";

describe("describeRenewsAt", () => {
  it("shows the date the monthly credits renew", () => {
    expect(describeRenewsAt("2026-12-31T00:00:00+00:00", "UTC")).toBe(
      "Your monthly credits renew on Dec 31, 2026.",
    );
  });

  it("says nothing without a date", () => {
    expect(describeRenewsAt(null)).toBe("");
  });

  it("says nothing for a date that can't be read", () => {
    expect(describeRenewsAt("nonsense")).toBe("");
  });
});