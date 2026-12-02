"use client";

import { useUserCurrency } from "@/hooks/use-user-currency";
import { describePrice } from "@/lib/currency/describe-price";
import { LocalizedText } from "@/components/i18n/localized-text";
import type { PriceProps } from "@/types/currency-display";

export function Price({ amountUsd, suffix = "" }: PriceProps) {
  const currency = useUserCurrency();
  const { main, note } = describePrice(amountUsd, currency);

  return (
    <span>
      <LocalizedText message={main} />
      {amountUsd > 0 ? suffix : ""}
      {note && <> (<LocalizedText message={note} />)</>}
    </span>
  );
}