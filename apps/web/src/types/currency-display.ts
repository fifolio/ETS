export interface PriceParts {
  main: string;
  note: string;
}

export interface PriceProps {
  amountUsd: number;
  suffix?: string;
}

/** Anything with stored preferences, such as the signed-in Appwrite user. */
export interface UserWithPrefs {
  prefs?: Record<string, unknown> | null;
}