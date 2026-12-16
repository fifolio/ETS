import { describe, expect, it } from "vitest";

import { readSubscription } from "@/lib/account/read-subscription";
import type { AppUser } from "@/types/auth/auth";

const makeUser = (labels: string[]) => ({ labels }) as unknown as AppUser;

describe("readSubscription", () => {
    it("is students when the user has no plan label", () => {
        expect(readSubscription(makeUser([]))).toBe("students");
    });

    it("reads a plan label", () => {
        expect(readSubscription(makeUser(["cvdone", "careershift"]))).toBe("careershift");
    });

    it("uses the highest plan when there are several", () => {
        expect(readSubscription(makeUser(["careershift", "urgent"]))).toBe("urgent");
    });
});