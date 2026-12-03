import { describe, expect, it } from "vitest";

import { LANGUAGES } from "@/i18n/languages";
import { en } from "@/i18n/messages/en";
import { fr } from "@/i18n/messages/fr";
import { describeLanguage } from "@/lib/language/describe-language";
import { translate } from "@/lib/i18n/translate";
import type { TranslateFunction } from "@/types/i18n";

const englishTranslate: TranslateFunction = (key, params) => translate(key, params, "en", en, en);
const frenchTranslate: TranslateFunction = (key, params) => translate(key, params, "fr", fr, en);

describe("describeLanguage", () => {
    it("shows every language with a web dictionary by its native name", () => {
        for (const [code, language] of Object.entries(LANGUAGES)) {
            expect(
                describeLanguage(
                    {
                        code,
                        name: language.nativeName,
                        native_name: language.nativeName,
                        direction: "ltr",
                        translated: false,
                    },
                    frenchTranslate,
                ),
            ).toBe(language.nativeName);
        }
    });

    it("uses the current language for the coming-soon label", () => {
        const unknown = { code: "xx", name: "Unknown", native_name: "Unknown", direction: "ltr", translated: false };

        expect(describeLanguage(unknown, englishTranslate)).toBe("Unknown — coming soon");
    });
});