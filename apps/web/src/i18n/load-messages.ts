import { LANGUAGES } from "@/i18n/languages";
import { PSEUDO_LANGUAGE } from "@/lib/i18n/constants";
import { makePseudoMessages } from "@/lib/i18n/make-pseudo";
import type { MessageDictionary } from "@/types/i18n";

/** The dictionary of a language. An unknown language gives English. */
export async function loadMessages(language: string): Promise<MessageDictionary> {
  if (language === PSEUDO_LANGUAGE) {
    return makePseudoMessages(await LANGUAGES.en.load());
  }
  return (LANGUAGES[language] ?? LANGUAGES.en).load();
}