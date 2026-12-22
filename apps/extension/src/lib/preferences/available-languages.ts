import { LANGUAGE_CODES } from "~constants/languages"
import { MESSAGES } from "~i18n/messages"

export const AVAILABLE_LANGUAGES = LANGUAGE_CODES.filter((code) => MESSAGES[code] !== undefined)