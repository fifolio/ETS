"use client";

import Link from "next/link";

import { usePlans } from "@/hooks/use-plans";
import { useTranslation } from "@/hooks/use-translation";
import { useUserCurrency } from "@/hooks/use-user-currency";
import { describeRateLocal } from "@/lib/currency/describe-rate-local";

export function TopUpButton() {
  const { t } = useTranslation();
  const { topup, paymentsEnabled } = usePlans();
  const currency = useUserCurrency();

  if (!topup) {
    return null;
  }
  const rate = describeRateLocal(topup, currency, t);
  const label = t("app.topup.buyCredits", { rate });
  return paymentsEnabled ? (
    <Link href="/subscribe?product=topup">{label}</Link>
  ) : (
    <button type="button" disabled>
      {label} {t("app.topup.opensSoon")}
    </button>
  );
}