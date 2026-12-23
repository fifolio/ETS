import { create } from "zustand"

import { DEFAULT_PREFERENCES } from "~constants/preferences"
import { PREFERENCES_CHANGED_EVENT } from "~constants/page-events"
import { announce } from "~lib/events/announce"
import { sendToBackground } from "~lib/messaging/send-to-background"
import { applyPatch } from "~lib/preferences/apply-patch"
import { directionFor } from "~lib/preferences/direction-for"
import { toStoreState } from "~lib/preferences/to-store-state"
import { useLocaleStore } from "~stores/locale/locale-store"
import type { ExtensionPreferences, PreferencesStoreActions, PreferencesStoreState } from "~types/preferences"

export const usePreferencesStore = create<PreferencesStoreState & PreferencesStoreActions>((set, get) => {
  function apply(preferences: ExtensionPreferences) {
    useLocaleStore.getState().setLanguage(preferences.language)
    set({ loaded: true, ...toStoreState(preferences) })
  }

  return {
    loaded: false,
    ...toStoreState(DEFAULT_PREFERENCES),

    load: async () => {
      const response = await sendToBackground<ExtensionPreferences>({ type: "load-preferences" })
      apply(response.ok ? response.data : DEFAULT_PREFERENCES)
    },

    setLanguageLocally: (language) => {
      useLocaleStore.getState().setLanguage(language)
      set({ direction: directionFor(language) })
    },

    update: async (patch) => {
      const { autoEvaluate, direction, theme } = get()
      const previous: ExtensionPreferences = {
        language: useLocaleStore.getState().language,
        direction,
        theme,
        autoEvaluate
      }
      apply(applyPatch(previous, patch)) // the screen follows at once
      const response = await sendToBackground<ExtensionPreferences>({ type: "update-preferences", patch })
      if (response.ok === true) {
        apply(response.data)
        announce(PREFERENCES_CHANGED_EVENT)
        return true
      }
      apply(previous) // saving failed: put things back
      return false
    }
  }
})