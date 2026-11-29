import type { UserWithPrefs } from "@/types/currency-display";

export function readCurrencyCode(user: UserWithPrefs | null | undefined): string | null {
  const value = user?.prefs?.currency;
  return typeof value === "string" && value.trim() ? value.trim().toLowerCase() : null;
}