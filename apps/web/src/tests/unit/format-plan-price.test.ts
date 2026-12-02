import { describe, expect, it } from "vitest";

import { formatPlanPrice } from "@/lib/plans/format-plan-price";
import { renderEnglishMessage } from "./helpers/translation";

describe("formatPlanPrice", () => {
    it("says Free for a price of zero", () => {
        expect(renderEnglishMessage(formatPlanPrice(0))).toBe("Free");
    });

    it("says the price is coming when it isn't set", () => {
        expect(renderEnglishMessage(formatPlanPrice(null))).toBe("Price announced soon");
    });

    it("shows a monthly price in dollars", () => {
        expect(renderEnglishMessage(formatPlanPrice(9.99))).toBe("$9.99 per month");
    });
});