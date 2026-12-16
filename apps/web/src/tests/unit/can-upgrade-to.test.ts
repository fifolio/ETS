import { describe, expect, it } from "vitest";

import { canUpgradeTo } from "@/lib/plans/can-upgrade-to";

describe("canUpgradeTo", () => {
    it.each([
        ["students", "careershift", true],
        ["students", "urgent", true],
        ["careershift", "urgent", true],
        ["urgent", "careershift", false],
        ["careershift", "careershift", false],
        ["careershift", "students", false],
    ] as const)("from %s to %s is %s", (current, target, expected) => {
        expect(canUpgradeTo(current, target)).toBe(expected);
    });
});