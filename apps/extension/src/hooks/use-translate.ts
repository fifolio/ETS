import { useCallback } from "react"

import { translate } from "~i18n/translate"
import { useLocaleStore } from "~stores/locale/locale-store"
import type { MessageKey, MessageParams } from "~types/i18n"

export function useTranslate() {
  const language = useLocaleStore((state) => state.language)
  return useCallback(
    (key: MessageKey, params?: MessageParams) => translate(language, key, params),
    [language]
  )
}