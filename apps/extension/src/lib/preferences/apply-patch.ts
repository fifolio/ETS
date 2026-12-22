import type { ExtensionPreferences, PreferencesPatch } from "~types/preferences"

import { directionFor } from "./direction-for"

/** The preferences as they will be once `patch` is saved. */
export function applyPatch(current: ExtensionPreferences, patch: PreferencesPatch): ExtensionPreferences {
  const language = patch.language ?? current.language
  return {
    language,
    direction: directionFor(language),
    theme: patch.theme ?? current.theme,
    autoEvaluate: patch.autoEvaluate ?? current.autoEvaluate
  }
}