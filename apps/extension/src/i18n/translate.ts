import type { LanguageCode, MessageKey, MessageParams } from "~types/i18n"

import { en } from "./messages/en"
import { MESSAGES } from "./messages"

export function translate(language: LanguageCode, key: MessageKey, params: MessageParams = {}): string {
  const template = MESSAGES[language]?.[key] ?? en[key]
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match
  )
}