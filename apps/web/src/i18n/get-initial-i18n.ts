import { cookies, headers } from "next/headers";

import { listLanguageCodes } from "@/i18n/list-language-codes";
import { loadMessages } from "@/i18n/load-messages";
import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE } from "@/lib/i18n/constants";
import { getDirection } from "@/lib/i18n/get-direction";
import { pickLanguageFromHeader } from "@/lib/i18n/pick-language-from-header";
import { resolveLanguage } from "@/lib/i18n/resolve-language";
import type { InitialI18n } from "@/types/i18n";

/** The language for this request: the saved choice, else the browser's, else English. */
export async function getInitialI18n(): Promise<InitialI18n> {
  const cookieStore = await cookies();
  const headerList = await headers();
  const supported = listLanguageCodes(process.env.NEXT_PUBLIC_DEV_TOOLS === "true");
  const language =
    resolveLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value, supported) ??
    pickLanguageFromHeader(headerList.get("accept-language"), supported) ??
    DEFAULT_LANGUAGE;
  return { language, dir: getDirection(language), messages: await loadMessages(language) };
}