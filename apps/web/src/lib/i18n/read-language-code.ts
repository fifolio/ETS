import { normalizeLanguage } from "@/lib/i18n/normalize-language";
import type { UserWithLanguage } from "@/types/i18n";

/** The language saved on the user's account, or null. Reads the field wherever the account keeps it. */
export function readLanguageCode(user: UserWithLanguage | null | undefined): string | null {
  return normalizeLanguage(user?.language ?? user?.prefs?.language);
}