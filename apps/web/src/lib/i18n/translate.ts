import { DEFAULT_LANGUAGE } from "@/lib/i18n/constants";
import { getPluralCategory } from "@/lib/i18n/get-plural-category";
import { interpolate } from "@/lib/i18n/interpolate";
import type { MessageDictionary, TranslateParams } from "@/types/i18n";

function findTemplate(key: string, count: unknown, language: string, dictionary: MessageDictionary): string | null {
  if (typeof count === "number") {
    const plural = dictionary[`${key}_${getPluralCategory(language, count)}`] ?? dictionary[`${key}_other`];
    if (plural !== undefined) {
      return plural;
    }
  }
  return dictionary[key] ?? null;
}

/** The text for a key: the language's own, else English, else the key itself. */
export function translate(
  key: string,
  params: TranslateParams | undefined,
  language: string,
  messages: MessageDictionary,
  fallback: MessageDictionary,
  onMissing?: (key: string) => void,
): string {
  const template =
    findTemplate(key, params?.count, language, messages) ??
    findTemplate(key, params?.count, DEFAULT_LANGUAGE, fallback);
  if (template === null) {
    onMissing?.(key);
    return key;
  }
  return interpolate(template, params);
}