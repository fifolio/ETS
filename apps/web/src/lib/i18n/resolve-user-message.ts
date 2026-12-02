import { en } from "@/i18n/messages/en";
import type { MessageKey, TranslateFunction, UserMessage } from "@/types/i18n";

function isMessageKey(value: string): value is MessageKey {
  return Object.prototype.hasOwnProperty.call(en, value);
}

export function resolveUserMessage(message: UserMessage, t: TranslateFunction): string {
  if (typeof message !== "string") {
    return t(message.key, message.params);
  }
  return isMessageKey(message) ? t(message) : message;
}
