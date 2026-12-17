import { create } from "zustand"

import { DEFAULT_LANGUAGE } from "~constants/languages"
import type { LanguageCode } from "~types/i18n"

interface LocaleState {
  language: LanguageCode
  setLanguage: (language: LanguageCode) => void
}

export const useLocaleStore = create<LocaleState>((set) => ({
  language: DEFAULT_LANGUAGE,
  setLanguage: (language) => set({ language })
}))