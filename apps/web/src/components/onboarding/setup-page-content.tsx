"use client";

import { SetupWizard } from "@/components/onboarding/setup-wizard";
import { useTranslation } from "@/hooks/use-translation";

export function SetupPageContent() {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t("app.setup.title")}</h1>
      <SetupWizard />
    </main>
  );
}
