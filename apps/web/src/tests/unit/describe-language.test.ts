import { describe, expect, it } from "vitest";

import { en } from "@/i18n/messages/en";
import { fr } from "@/i18n/messages/fr";
import { describeLanguage } from "@/lib/language/describe-language";
import { translate } from "@/lib/i18n/translate";
import type { TranslateFunction } from "@/types/i18n";

const englishTranslate: TranslateFunction = (key, params) => translate(key, params, "en", en, en);
const frenchTranslate: TranslateFunction = (key, params) => translate(key, params, "fr", fr, en);

describe("describeLanguage", () => {
    it("shows a translated language by its name", () => {
        const english = { code: "en", name: "English", native_name: "English", direction: "ltr", translated: true };

        expect(describeLanguage(english, frenchTranslate)).toBe("English");
    });

    it("shows an untranslated language's native name with a localized status", () => {
        const arabic = { code: "ar", name: "Arabic", native_name: "العربية", direction: "rtl", translated: false };

        expect(describeLanguage(arabic, frenchTranslate)).toBe("العربية — bientôt disponible");
    });

    it("doesn't mark a language that has a web dictionary when the API flag is stale", () => {
        const french = { code: "fr", name: "French", native_name: "Français", direction: "ltr", translated: false };

        expect(describeLanguage(french, frenchTranslate)).toBe("Français");
    });

    it("uses the current language for the coming-soon label", () => {
        const spanish = { code: "es", name: "Spanish", native_name: "Español", direction: "ltr", translated: false };

        expect(describeLanguage(spanish, englishTranslate)).toBe("Español — coming soon");
    });
});