import { describe, expect, it } from "vitest";

import { getCreditsState } from "@/lib/credits/get-credits-state";

describe("getCreditsState", () => {
    it.each([
        [0, "empty"],
        [5, "low"],
        [6, "ok"],
    ] as const)("%i credits is %s at one credit per evaluation", (credits, state) => {
        expect(getCreditsState(credits, 1)).toBe(state);
    });
});
