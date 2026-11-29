import type { CurrencyInfo } from "@/types/currency";

/** The user's currency when it isn't USD and is known, otherwise null (show USD). */
export function pickCurrency(code: string | null, list: CurrencyInfo[]): CurrencyInfo | null {
  if (!code || code.toLowerCase() === "usd") {
    return null;
  }
  return list.find((currency) => currency.code.toLowerCase() === code.toLowerCase()) ?? null;
}