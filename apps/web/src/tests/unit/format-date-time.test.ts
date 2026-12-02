import { describe, expect, it } from "vitest";

import { formatDateTime } from "@/lib/format/format-date-time";

describe("formatDateTime", () => {
    it("formats an ISO date for people", () => {
        const text = formatDateTime("2026-11-11T12:00:00+00:00", "UTC");

        expect(text).toMatch(/Nov 11, 2026/);
        expect(text).toMatch(/12:00/);
    });

    it("returns null when there is no date", () => {
        expect(formatDateTime(null)).toBeNull();
    });

    it("returns null for something that isn't a date", () => {
        expect(formatDateTime("not a date")).toBeNull();
    });
});