import type { ReactNode } from "react";

import type { en } from "@/i18n/messages/en";

export type Messages = typeof en;
export type MessageDictionary = Record<string, string>;
export type TranslateParams = Record<string, string | number>;
export type Direction = "ltr" | "rtl";
export type PluralCategory = "zero" | "one" | "two" | "few" | "many" | "other";

type PluralBase<K extends string> = K extends `${infer Base}_${PluralCategory}` ? Base : never;

/** What t() accepts: plain keys, and the base of plural keys (items for items_one and items_other). */
export type MessageKey =
  | Exclude<keyof Messages, `${string}_${PluralCategory}`>
  | PluralBase<keyof Messages & string>;

export type TranslateFunction = (key: MessageKey, params?: TranslateParams) => string;

export interface MessageDescriptor {
  key: MessageKey;
  params?: TranslateParams;
}

export type UserMessage = string | MessageDescriptor;

export interface LanguageOption {
  code: string;
  nativeName: string;
}

export interface LanguageDefinition {
  nativeName: string;
  load: () => Promise<MessageDictionary>;
}

export interface InitialI18n {
  language: string;
  dir: Direction;
  messages: MessageDictionary;
}

export interface I18nProviderProps {
  initialLanguage: string;
  initialMessages: MessageDictionary;
  children: ReactNode;
}

export interface I18nContextValue {
  language: string;
  dir: Direction;
  t: TranslateFunction;
  setLanguage: (code: string) => Promise<void>;
  languages: LanguageOption[];
}

export interface UserWithLanguage {
  language?: unknown;
  prefs?: Record<string, unknown> | null;
}