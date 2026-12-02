"use client";

import { useCredits } from "@/hooks/use-credits";
import { useTranslation } from "@/hooks/use-translation";
import { countEvaluationsLeft } from "@/lib/credits/count-evaluations-left";
import { describeRenewsAt } from "@/lib/credits/describe-renews-at";
import { LocalizedText } from "@/components/i18n/localized-text";
import { TimeSavedLine } from "../billing/time-saved-line";
import { TopUpButton } from "./top-up-button";

export function CreditsSection() {
  const { t } = useTranslation();
  const { credits, error } = useCredits();
  const renewal = credits?.renews_at ? describeRenewsAt(credits.renews_at) : null;

  return (
    <section>
      <h2>{t("app.settings.credits.title")}</h2>
      {error && <p role="alert"><LocalizedText message={error} /></p>}
      {!credits && !error && <p>{t("common.loading")}</p>}
      {credits && (
        <>
          <p>
            {t("app.settings.credits.total", {
              total: credits.total,
              evaluations: countEvaluationsLeft(credits.total, credits.credits_per_evaluation),
            })}
            <br />
            <TimeSavedLine credits={credits.total} />
          </p>
          <ul>
            <li>{t("app.settings.credits.monthlyAllowance")} {credits.subscription}</li>
            <li>{t("app.settings.credits.welcomeBonus")} {credits.promotional}</li>
            <li>{t("app.settings.credits.purchased")} {credits.purchased}</li>
          </ul>
          <p>
            {t("app.settings.credits.description", { cost: credits.credits_per_evaluation })}
          </p>
          {renewal && <p><LocalizedText message={renewal} /></p>}
          <TopUpButton />
        </>
      )}
    </section>
  );
}
