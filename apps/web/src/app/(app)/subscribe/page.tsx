"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

import { CheckoutPanel } from "@/components/subscribe/checkout-panel";
import { TopupPicker } from "@/components/subscribe/topup-picker";
import { usePlans } from "@/hooks/use-plans";
import { useTranslation } from "@/hooks/use-translation";
import { describeProduct } from "@/lib/checkout/describe-product";
import { parseProduct } from "@/lib/checkout/parse-product";
import { parseAmountText } from "@/lib/topup/parse-amount-text";
import { LocalizedText } from "@/components/i18n/localized-text";

function SubscribeContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { t } = useTranslation();
  const paymentSucceeded =
    params.get("payment_result") === "success" || params.get("payment") === "success";
  const product = parseProduct(params.get("product"));
  const { topup, error } = usePlans();

  useEffect(() => {
    if (paymentSucceeded) {
      router.replace("/settings?payment_result=success");
    }
  }, [paymentSucceeded, router]);

  if (paymentSucceeded) {
    return (
      <main>
        <p>{t("common.loading")}</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main>
        <h1>{t("app.subscribe.checkout")}</h1>
        <p>{t("app.subscribe.choosePlanOrCredits")}</p>
        <Link href="/settings">{t("app.subscribe.goToSettings")}</Link>
      </main>
    );
  }
  if (product === "topup") {
    const cents = parseAmountText(params.get("amount") ?? "");
    if (cents === null) {
      return (
        <main>
          <h1>{t("app.subscribe.buyCredits")}</h1>
          {error && <p role="alert"><LocalizedText message={error} /></p>}
          {!topup && !error && <p>{t("common.loading")}</p>}
          {topup && (
            <TopupPicker
              config={topup}
              onContinue={(chosen) =>
                router.push(
                  `/subscribe?product=topup&amount=${(chosen / 100).toFixed(2)}`,
                )
              }
            />
          )}
          <p>
            <Link href="/settings">{t("app.subscribe.cancel")}</Link>
          </p>
        </main>
      );
    }
    return (
      <main>
        <h1>{t("app.subscribe.checkout")}</h1>
        <p>{t(describeProduct(product))}</p>
        <CheckoutPanel product={product} amountUsd={cents / 100} />
      </main>
    );
  }
  return (
    <main>
      <h1>{t("app.subscribe.checkout")}</h1>
      <p>{t(describeProduct(product))}</p>
      <CheckoutPanel product={product} />
    </main>
  );
}

export default function SubscribePage() {
  return (
    <Suspense>
      <SubscribeContent />
    </Suspense>
  );
}
