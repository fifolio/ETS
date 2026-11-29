import { describePrice } from "@/lib/currency/describe-price";
import type { CurrencyInfo } from "@/types/currency";
import type { TopupConfig } from "@/types/topup";

/** "$1.00 = 8 credits", or "about TND 3.10 = 8 credits" in the user's currency. */
export function describeRateLocal(config: TopupConfig, currency: CurrencyInfo | null): string {
  return `${describePrice(1, currency).main} = ${config.credits_per_usd} credits`;
}