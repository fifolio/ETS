import { en } from "@/i18n/messages/en";
import { resolveUserMessage } from "@/lib/i18n/resolve-user-message";
import { translate } from "@/lib/i18n/translate";
import type { TranslateFunction, UserMessage } from "@/types/i18n";

export const englishTranslate: TranslateFunction = (key, params) =>
  translate(key, params, "en", en, en);

export function renderEnglishMessage(message: UserMessage | null): string | null {
  return message === null ? null : resolveUserMessage(message, englishTranslate);
}
