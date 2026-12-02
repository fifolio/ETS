"use client";

import Link from "next/link";

import { Price } from "@/components/billing/price";
import { useCheckout } from "@/hooks/use-checkout";
import { useTranslation } from "@/hooks/use-translation";
import type { CheckoutPanelProps } from "@/types/checkout";

import { WhopCheckout } from "./whop-checkout";
import { LocalizedText } from "../i18n/localized-text";

export function CheckoutPanel({ product, amountUsd }: CheckoutPanelProps) {
  const { t } = useTranslation();
  const { session, error } = useCheckout(product, amountUsd);
  return (
    <div>
      {error && <p role="alert"><LocalizedText message={error} /></p>}
      {!session && !error && <p>{t("app.checkout.preparing")}</p>}
      {session && (
        <>
          <p>
            {t("app.checkout.total")} <Price amountUsd={session.amount_cents / 100} />.{" "}
            {t("app.checkout.adds", {
              credits: session.credits,
              monthly: product === "topup" ? "" : t("app.checkout.monthly"),
            })}
          </p>
          <WhopCheckout
            session={session}
            returnUrl={`${window.location.origin}/settings?payment_result=success`}
          />
          <p>
            {t("app.checkout.trouble")}{" "}
            <a href={session.checkout_url}>{t("app.checkout.openSecurePage")}</a>.
          </p>
        </>
      )}
      <p>
        <Link href="/settings">{t("app.checkout.cancel")}</Link>
      </p>
    </div>
  );
}
