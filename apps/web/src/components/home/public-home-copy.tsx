"use client";

import { useTranslation } from "@/hooks/use-translation";

export function PublicHomeCopy() {
  const { t } = useTranslation();

  return (
    <>
      <h1>{t("app.home.title")}</h1>
      <p>{t("app.home.tagline")}</p>
    </>
  );
}
