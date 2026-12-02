"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { I18nContext } from "@/contexts/i18n/i18n-context";
import { listLanguageCodes } from "@/i18n/list-language-codes";
import { listLanguageOptions } from "@/i18n/list-language-options";
import { loadMessages } from "@/i18n/load-messages";
import { en } from "@/i18n/messages/en";
import { buildLanguageCookie } from "@/lib/i18n/build-language-cookie";
import { DEFAULT_LANGUAGE } from "@/lib/i18n/constants";
import { getDirection } from "@/lib/i18n/get-direction";
import { readLanguageCode } from "@/lib/i18n/read-language-code";
import { resolveLanguage } from "@/lib/i18n/resolve-language";
import { translate } from "@/lib/i18n/translate";
import { useAuthStore } from "@/stores/auth/auth-store";
import type { I18nProviderProps, MessageDictionary, MessageKey, TranslateParams } from "@/types/i18n";

const DEV_TOOLS = process.env.NEXT_PUBLIC_DEV_TOOLS === "true";
const warned = new Set<string>();

function warnOnce(key: string) {
  if (!warned.has(key)) {
    warned.add(key);
    console.warn(`Missing translation: ${key}`);
  }
}

export function I18nProvider({ initialLanguage, initialMessages, children }: I18nProviderProps) {
  const user = useAuthStore((state) => state.user);
  const [language, setLanguageState] = useState(initialLanguage);
  const [messages, setMessages] = useState<MessageDictionary>(initialMessages);
  const latest = useRef(initialLanguage); // the newest choice wins when loads finish out of order
  const devOverride = useRef(false);

  const setLanguage = useCallback(async (code: string) => {
    const target = resolveLanguage(code, listLanguageCodes(DEV_TOOLS));
    if (!target || target === latest.current) {
      return;
    }
    const previous = latest.current;
    latest.current = target;
    let loaded: MessageDictionary;
    try {
      loaded = await loadMessages(target);
    } catch {
      if (latest.current === target) {
        latest.current = previous;
      }
      return;
    }
    if (latest.current !== target) {
      return;
    }
    setMessages(loaded);
    setLanguageState(target);
    document.cookie = buildLanguageCookie(target);
  }, []);

  // The language saved on the account wins. A language without a dictionary yet shows English.
  const preferred = readLanguageCode(user);
  useEffect(() => {
    if (!preferred || devOverride.current) {
      return;
    }
    void setLanguage(resolveLanguage(preferred, listLanguageCodes(DEV_TOOLS)) ?? DEFAULT_LANGUAGE);
  }, [preferred, setLanguage]);

  // Development only: ?lang=en-xa shows any page in the pseudo language.
  useEffect(() => {
    if (!DEV_TOOLS) {
      return;
    }
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested) {
      devOverride.current = true;
      void setLanguage(requested);
    }
  }, [setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = getDirection(language);
  }, [language]);

  const t = useCallback(
    (key: MessageKey, params?: TranslateParams) =>
      translate(key, params, language, messages, en, DEV_TOOLS ? warnOnce : undefined),
    [language, messages],
  );

  const value = useMemo(
    () => ({ language, dir: getDirection(language), t, setLanguage, languages: listLanguageOptions(DEV_TOOLS) }),
    [language, t, setLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}