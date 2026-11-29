import { getCurrencyDigits } from "@/lib/currency/get-currency-digits";
import { formatMoney } from "@/lib/currency/format-money";
import { formatUsd } from "@/lib/topup/format-usd";
import type { CurrencyInfo } from "@/types/currency";
import type { PriceParts } from "@/types/currency-display";

/** What a USD price reads in the user's currency: an estimate first, the real USD charge as a note. */
export function describePrice(amountUsd: number, currency: CurrencyInfo | null): PriceParts {
  if (amountUsd <= 0) {
    return { main: "Free", note: "" };
  }
  const usd = formatUsd(Math.round(amountUsd * 100));
  const rate = currency?.rate_from_usd ?? 0;
  if (!currency || currency.code.toLowerCase() === "usd" || !Number.isFinite(rate) || rate <= 0) {
    return { main: usd, note: "" };
  }
  const local = formatMoney(amountUsd * rate, currency.symbol, getCurrencyDigits(currency.code));
  return { main: `about ${local}`, note: `charged ${usd} USD` };
}