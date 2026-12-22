import { RTL_LANGUAGES } from "~constants/languages"
import type { LanguageCode } from "~types/i18n"

export function directionFor(language: LanguageCode): "ltr" | "rtl" {
  return (RTL_LANGUAGES as readonly string[]).includes(language) ? "rtl" : "ltr"
}