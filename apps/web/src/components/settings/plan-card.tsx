import { describeCredits } from "@/lib/plans/describe-credits";
import { describeJobBoards } from "@/lib/plans/describe-job-boards";
import type { PlanCardProps } from "@/types/plans";
import { Price } from "@/components/billing/price";
import { TimeSavedLine } from "../billing/time-saved-line";
import { useTranslation } from "@/hooks/use-translation";
import { LocalizedText } from "../i18n/localized-text";

export function PlanCard({
  plan,
  current,
  upgradable,
  paymentsEnabled,
  busy,
  onUpgrade,
}: PlanCardProps) {
  const { t } = useTranslation();
  return (
    <li>
      <strong>{plan.name}</strong>
      {current && ` ${t("app.settings.plan.current")}`}
      <br />
      <LocalizedText message={describeJobBoards(plan.job_board_count)} />,{" "}
      {plan.price_usd_per_month === null ? (
        t("app.settings.plan.pricingUnavailable")
      ) : (
        <Price amountUsd={plan.price_usd_per_month} suffix={t("app.settings.plan.perMonth")} />
      )}
      {upgradable && (
        <>
          <br />
          <button
            type="button"
            onClick={() => onUpgrade(plan.id)}
            disabled={!paymentsEnabled || busy}
          >
            {paymentsEnabled
              ? t("app.settings.plan.upgrade", { plan: plan.name })
              : t("app.settings.plan.upgradesSoon")}
          </button>
        </>
      )}
      <br />
      <LocalizedText message={describeCredits(plan.monthly_credits)} />
      <br />
      <TimeSavedLine credits={plan.monthly_credits} perMonth />
    </li>
  );
}
