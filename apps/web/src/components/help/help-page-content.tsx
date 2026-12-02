"use client";

import Link from "next/link";
import { useState } from "react";

import { useHelpOptions } from "@/hooks/use-help-options";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";

import { LocalizedText } from "../i18n/localized-text";
import { FaqSection } from "./faq-section";
import { MyTicketsSection } from "./my-tickets-section";
import { TicketForm } from "./ticket-form";

export function HelpPageContent() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const { options, error } = useHelpOptions();
  const [version, setVersion] = useState(0);

  return (
    <main>
      <h1>{t("app.home.helpTitle")}</h1>
      <p>{t("app.help.intro")}</p>
      <FaqSection />
      <section>
        <h2>{t("app.help.contactTitle")}</h2>
        {!user && !loading && (
          <p>
            {t("app.help.loginHint")} <Link href="/login">{t("app.navigation.login")}</Link>{" "}
            {t("app.help.followRequestsHint")}
          </p>
        )}
        {error && <p role="alert"><LocalizedText message={error} /></p>}
        {(!options || loading) && !error && <p>{t("common.loading")}</p>}
        {options && !loading && <TicketForm options={options} onCreated={() => setVersion((current) => current + 1)} />}
      </section>
      {user && <MyTicketsSection options={options} version={version} />}
    </main>
  );
}