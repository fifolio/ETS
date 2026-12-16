import { describe, expect, it } from "vitest";

import { describeProduct } from "@/lib/checkout/describe-product";
import { renderEnglishMessage } from "./helpers/translation";

describe("describeProduct", () => {
    it("names the plans", () => {
        expect(renderEnglishMessage(describeProduct("careershift"))).toBe("The Career Shift plan");
        expect(renderEnglishMessage(describeProduct("urgent"))).toBe("The Urgent plan");
    });

    it("names the top-up", () => {
        expect(renderEnglishMessage(describeProduct("topup"))).toBe("A credit top-up");
    });
});