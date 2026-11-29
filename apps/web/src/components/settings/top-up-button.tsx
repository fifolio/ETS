"use client";

import Link from "next/link";

import { usePlans } from "@/hooks/use-plans";
import { useUserCurrency } from "@/hooks/use-user-currency";
import { describeRateLocal } from "@/lib/currency/describe-rate-local";

export function TopUpButton() {
  const { topup, paymentsEnabled } = usePlans();
  const currency = useUserCurrency();

  if (!topup) {
    return null;
  }
  const label = `Buy credits (${describeRateLocal(topup, currency)})`;
  return paymentsEnabled ? (
    <Link href="/subscribe?product=topup">{label}</Link>
  ) : (
    <button type="button" disabled>
      {label} (opens soon)
    </button>
  );
}