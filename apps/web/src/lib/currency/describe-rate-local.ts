import { describePrice } from "@/lib/currency/describe-price";
import { resolveUserMessage } from "@/lib/i18n/resolve-user-message";
import type { CurrencyInfo } from "@/types/currency";
import type { TopupConfig } from "@/types/topup";
import type { TranslateFunction } from "@/types/i18n";

/** "$1.00 = 8 credits", or "about TND 3.10 = 8 credits" in the user's currency. */
export function describeRateLocal(
  config: TopupConfig,
  currency: CurrencyInfo | null,
  t: TranslateFunction,
): string {
  return t("app.topup.rate", {
    price: resolveUserMessage(describePrice(1, currency).main, t),
    credits: config.credits_per_usd,
  });
}