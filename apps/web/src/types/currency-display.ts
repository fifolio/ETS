import type { UserMessage } from "@/types/i18n";

export interface PriceParts {
  main: UserMessage;
  note: UserMessage | null;
}

export interface PriceProps {
  amountUsd: number;
  suffix?: string;
}

/** Anything with stored preferences, such as the signed-in Appwrite user. */
export interface UserWithPrefs {
  prefs?: Record<string, unknown> | null;
}