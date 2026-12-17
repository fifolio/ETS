import type { LanguageCode, MessageDictionary } from "~types/i18n"

import { en } from "./en"

// When adding a new language file, add one line here (for example: fr).
export const MESSAGES: Partial<Record<LanguageCode, MessageDictionary>> = { en }