"use client";

import { useUserCurrency } from "@/hooks/use-user-currency";
import { describePrice } from "@/lib/currency/describe-price";
import type { PriceProps } from "@/types/currency-display";

export function Price({ amountUsd, suffix = "" }: PriceProps) {
  const currency = useUserCurrency();
  const { main, note } = describePrice(amountUsd, currency);

  return (
    <span>
      {main}
      {amountUsd > 0 ? suffix : ""}
      {note && ` (${note})`}
    </span>
  );
}