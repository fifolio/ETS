"use client";

import { useTranslation } from "@/hooks/use-translation";

export default function JobsHistoryPage() {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t("app.history.title")}</h1>
      <p>{t("app.history.comingSoon")}</p>
    </main>
  );
}