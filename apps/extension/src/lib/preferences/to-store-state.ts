import type { ExtensionPreferences, PreferencesStoreState } from "~types/preferences"

export function toStoreState(preferences: ExtensionPreferences): Omit<PreferencesStoreState, "loaded"> {
  return {
    autoEvaluate: preferences.autoEvaluate,
    direction: preferences.direction,
    theme: preferences.theme
  }
}