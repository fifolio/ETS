"use client";

import type { ErrorPageProps } from "@/types/error-page";
import Link from "next/link";

import { I18nProvider } from "@/components/i18n/i18n-provider";
import { useTranslation } from "@/hooks/use-translation";
import { en } from "@/i18n/messages/en";

function GlobalErrorContent({ error, reset }: ErrorPageProps) {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t("error.generic.title")}</h1>
      <p>{t("error.generic.message")}</p>
      {error.digest && <p>{t("error.reference", { code: error.digest })}</p>}
      <p>
        <button type="button" onClick={reset}>
          {t("common.tryAgain")}
        </button>{" "}
        <Link href="/">{t("error.goHome")}</Link>
      </p>
    </main>
  );
}

export default function GlobalError(props: ErrorPageProps) {
  return (
    <html lang="en">
      <body>
        <I18nProvider initialLanguage="en" initialMessages={en}>
          <GlobalErrorContent {...props} />
        </I18nProvider>
      </body>
    </html>
  );
}
