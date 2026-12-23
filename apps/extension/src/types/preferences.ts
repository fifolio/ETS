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

/** A change the user makes in the dialog: only the fields that change. */
export interface PreferencesPatch {
  autoEvaluate?: boolean
  language?: LanguageCode
  theme?: "light" | "dark"
}

/** The body of PATCH /preferences. */
export interface PreferencesPatchBody {
  auto_evaluate?: boolean
  language?: string
  theme?: "light" | "dark"
}

export interface PreferencesStoreState {
  loaded: boolean
  autoEvaluate: boolean
  direction: "ltr" | "rtl"
  theme: "light" | "dark"
}

export interface PreferencesStoreActions {
  load: () => Promise<void>
  /** Applies a language choice locally before the user is authenticated. */
  setLanguageLocally: (language: LanguageCode) => void
  /** Applies the change at once. Resolves false (and undoes it) when saving fails. */
  update: (patch: PreferencesPatch) => Promise<boolean>
}