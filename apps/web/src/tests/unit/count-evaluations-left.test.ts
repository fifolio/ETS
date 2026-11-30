import { describe, expect, it } from "vitest";

import { countEvaluationsLeft } from "@/lib/credits/count-evaluations-left";

describe("countEvaluationsLeft", () => {
    it("divides the credits by the cost of an evaluation", () => {
        expect(countEvaluationsLeft(15, 1)).toBe(15);
        expect(countEvaluationsLeft(15, 2)).toBe(7);
    });

    it("is zero without credits", () => {
        expect(countEvaluationsLeft(0, 1)).toBe(0);
    });

    it("is zero when the cost of an evaluation is not positive", () => {
        expect(countEvaluationsLeft(10, 0)).toBe(0);
    });
});