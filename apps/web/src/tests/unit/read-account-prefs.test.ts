import { describe, expect, it } from "vitest";

import { readAccountPrefs } from "@/lib/account/read-account-prefs";
import type { AppUser } from "@/types/auth/auth";

const makeUser = (prefs: object) => ({ prefs }) as unknown as AppUser;

describe("readAccountPrefs", () => {
    it("uses light and English when nothing is saved", () => {
        expect(readAccountPrefs(makeUser({}))).toEqual({
            theme: "light",
            language: "en",
            autoEvaluate: false,
        });
    });

    it("reads saved values", () => {
        expect(readAccountPrefs(makeUser({ theme: "dark", language: "ar" }))).toEqual({
            theme: "dark",
            language: "ar",
            autoEvaluate: false,
        });
    });

    it("falls back to the defaults for an unknown theme and a malformed language", () => {
        expect(readAccountPrefs(makeUser({ theme: "neon", language: "English!" }))).toEqual({
            theme: "light",
            language: "en",
            autoEvaluate: false,
        });
    });

    it("accepts any language code of two or three letters", () => {
        expect(readAccountPrefs(makeUser({ language: "fil" })).language).toBe("fil");
    });

    it("only enables auto-evaluate for a real true value", () => {
        expect(readAccountPrefs(makeUser({ autoEvaluate: true })).autoEvaluate).toBe(true);
        expect(readAccountPrefs(makeUser({ autoEvaluate: "true" })).autoEvaluate).toBe(false);
        expect(readAccountPrefs(makeUser({ autoEvaluate: 1 })).autoEvaluate).toBe(false);
    });
});