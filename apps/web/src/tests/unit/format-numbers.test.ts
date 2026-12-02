import { describe, expect, it } from "vitest";

import { formatCash } from "@/lib/format/format-cash";
import { formatCount } from "@/lib/format/format-count";
import { formatHours } from "@/lib/format/format-hours";
import { englishTranslate } from "./helpers/translation";

describe("number formatting", () => {
    it("groups the thousands of a count", () => {
        expect(formatCount(1234567)).toBe("1,234,567");
    });

    it("formats hours with singular and plural units", () => {
        expect(formatHours(1, englishTranslate)).toBe("1 hour");
        expect(formatHours(2, englishTranslate)).toBe("2 hours");
        expect(formatHours(1234.56, englishTranslate)).toBe("1234 hours, 33 minutes and 36 seconds");
    });

    it("shows cash in whole dollars", () => {
        expect(formatCash(98765.4)).toBe("$98,765");
    });
});