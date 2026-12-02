import { RTL_LANGUAGES } from "@/lib/i18n/constants";
import type { Direction } from "@/types/i18n";

export function getDirection(language: string): Direction {
  return RTL_LANGUAGES.includes(language.toLowerCase().split("-")[0]) ? "rtl" : "ltr";
}