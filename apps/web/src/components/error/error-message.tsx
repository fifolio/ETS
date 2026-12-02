"use client";

import Link from "next/link";

import { useTranslation } from "@/hooks/use-translation";
import type { ErrorMessageProps } from "@/types/error-page";

export function ErrorMessage({ titleKey, messageKey, reference, onRetry }: ErrorMessageProps) {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t(titleKey)}</h1>
      <p>{t(messageKey)}</p>
      {reference && <p>{t("error.reference", { code: reference })}</p>}
      <p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            {t("common.tryAgain")}
          </button>
        )}{" "}
        <Link href="/">{t("error.goHome")}</Link> <Link href="/dashboard">{t("error.goDashboard")}</Link>
      </p>
    </main>
  );
}