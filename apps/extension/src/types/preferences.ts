import type { LanguageCode } from "~types/i18n"

/** The answer of GET /preferences. */
export interface PreferencesDto {
  theme: string
  language: string
  effective_language: string
  direction: string
  currency: string
  currency_symbol: string
  auto_evaluate: boolean
}

/** What the extension actually uses. */
export interface ExtensionPreferences {
  language: LanguageCode
  direction: "ltr" | "rtl"
  theme: "light" | "dark"
  autoEvaluate: boolean
}

export interface PreferencesStoreState {
  loaded: boolean
  autoEvaluate: boolean
  direction: "ltr" | "rtl"
  theme: "light" | "dark"
}

export interface PreferencesStoreActions {
  load: () => Promise<void>
}