import { LANGUAGES } from "@/i18n/languages";
import { PSEUDO_LANGUAGE } from "@/lib/i18n/constants";
import type { LanguageOption } from "@/types/i18n";

export function listLanguageOptions(devTools: boolean): LanguageOption[] {
  const options = Object.entries(LANGUAGES).map(([code, item]) => ({ code, nativeName: item.nativeName }));
  return devTools ? [...options, { code: PSEUDO_LANGUAGE, nativeName: "Pseudo (dev)" }] : options;
}