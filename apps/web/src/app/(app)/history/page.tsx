"use client";

import { JobsHistorySection } from "@/components/history/jobs-history-section";
import { useTranslation } from "@/hooks/use-translation";

export default function JobsHistoryPage() {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t("app.history.title")}</h1>
      <JobsHistorySection />
    </main>
  );
}
