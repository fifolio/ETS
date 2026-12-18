import type { ExtensionPreferences } from "~types/preferences"

export const PREFERENCES_KEY = "ets.preferences"

/** Used before login, when the API can't be reached for the first time, and after logout. */
export const DEFAULT_PREFERENCES: ExtensionPreferences = {
  language: "en",
  direction: "ltr",
  theme: "light",
  autoEvaluate: false
}