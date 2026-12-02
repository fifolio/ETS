import { describe, expect, it } from "vitest";

import { formatLocalDateTime } from "@/lib/i18n/format-local-date-time";

const DATE = new Date("2026-12-05T14:30:00Z");

describe("formatLocalDateTime", () => {
  it("formats the date in the page language", () => {
    expect(formatLocalDateTime(DATE, "fr")).toBe(DATE.toLocaleString("fr"));
  });

  it("falls back to the browser default for a language it can't format", () => {
    expect(formatLocalDateTime(DATE, "not a language!")).toBe(DATE.toLocaleString());
  });
});