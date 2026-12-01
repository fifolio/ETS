import { describe, expect, it } from "vitest";

import { checkScreenshot } from "@/lib/help/check-screenshot";

import { HELP_OPTIONS } from "../helpers/help-options";

const limits = HELP_OPTIONS.limits;

describe("checkScreenshot", () => {
  it("accepts a PNG within the limit", () => {
    expect(checkScreenshot({ name: "a.png", type: "image/png", size: 1000 }, limits)).toBe("");
  });

  it.each(["image/svg+xml", "image/gif", "application/pdf"])("refuses %s", (type) => {
    expect(checkScreenshot({ name: "a", type, size: 1000 }, limits)).toBe(
      "The attached image must be a PNG, JPEG, or WebP image.",
    );
  });

  it("refuses an image over the limit", () => {
    expect(checkScreenshot({ name: "a.png", type: "image/png", size: 3145729 }, limits)).toBe(
      "The attached image is larger than 3 MB.",
    );
  });

  it("refuses an empty file", () => {
    expect(checkScreenshot({ name: "a.png", type: "image/png", size: 0 }, limits)).toBe("That file is empty.");
  });
});