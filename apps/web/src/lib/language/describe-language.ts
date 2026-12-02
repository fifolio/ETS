import { LANGUAGES } from "@/i18n/languages";
import type { TranslateFunction } from "@/types/i18n";
import type { LanguageInfo } from "@/types/language";

/** Shows the language's native name and marks languages without a web dictionary. */
export function describeLanguage(language: LanguageInfo, t: TranslateFunction): string {
    const label = language.native_name;
    return Object.prototype.hasOwnProperty.call(LANGUAGES, language.code)
        ? label
        : t("app.language.comingSoon", { label });
}