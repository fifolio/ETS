import type { LANGUAGE_CODES } from "~constants/languages"
import type { en } from "~i18n/messages/en.ts"

export type LanguageCode = (typeof LANGUAGE_CODES)[number]
export type MessageDictionary = Record<string, string>
export type MessageKey = keyof typeof en
export type MessageParams = Record<string, string | number>