import { create } from "zustand"

import { DEFAULT_PREFERENCES } from "~constants/preferences"
import { sendToBackground } from "~lib/messaging/send-to-background"
import { useLocaleStore } from "~stores/locale/locale-store"
import type { ExtensionPreferences, PreferencesStoreActions, PreferencesStoreState } from "~types/preferences"

export const usePreferencesStore = create<PreferencesStoreState & PreferencesStoreActions>((set) => ({
  loaded: false,
  autoEvaluate: DEFAULT_PREFERENCES.autoEvaluate,
  direction: DEFAULT_PREFERENCES.direction,
  theme: DEFAULT_PREFERENCES.theme,

  load: async () => {
    const response = await sendToBackground<ExtensionPreferences>({ type: "load-preferences" })
    const preferences = response.ok ? response.data : DEFAULT_PREFERENCES
    useLocaleStore.getState().setLanguage(preferences.language)
    set({
      loaded: true,
      autoEvaluate: preferences.autoEvaluate,
      direction: preferences.direction,
      theme: preferences.theme
    })
  }
}))