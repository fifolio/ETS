import { LANGUAGE_CODES, RTL_LANGUAGES } from "~constants/languages"
import { DEFAULT_PREFERENCES } from "~constants/preferences"
import { MESSAGES } from "~i18n/messages"
import type { LanguageCode } from "~types/i18n"
import type { ExtensionPreferences, PreferencesDto } from "~types/preferences"

/** The language only counts when this extension has a file for it. */
function pickLanguage(code: string): LanguageCode {
  const known = (LANGUAGE_CODES as readonly string[]).includes(code) ? (code as LanguageCode) : null
  return known && MESSAGES[known] ? known : DEFAULT_PREFERENCES.language
}

export function toExtensionPreferences(dto: PreferencesDto): ExtensionPreferences {
  const language = pickLanguage(dto.language)
  return {
    language,
    direction: (RTL_LANGUAGES as readonly string[]).includes(language) ? "rtl" : "ltr",
    theme: dto.theme === "dark" ? "dark" : "light",
    autoEvaluate: dto.auto_evaluate === true // strict: automatic mode spends credits
  }
}