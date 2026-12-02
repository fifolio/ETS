import { LANGUAGES } from "@/i18n/languages";
import { PSEUDO_LANGUAGE } from "@/lib/i18n/constants";

/** The languages the app can show. The pseudo language is only for development. */
export function listLanguageCodes(devTools: boolean): string[] {
  const codes = Object.keys(LANGUAGES);
  return devTools ? [...codes, PSEUDO_LANGUAGE] : codes;
}