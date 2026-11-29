import { describeCredits } from "@/lib/plans/describe-credits";
import { describeJobBoards } from "@/lib/plans/describe-job-boards";
import type { PlanCardProps } from "@/types/plans";
import { Price } from "@/components/billing/price";
import { TimeSavedLine } from "../billing/time-saved-line";

export function PlanCard({
  plan,
  current,
  upgradable,
  paymentsEnabled,
  busy,
  onUpgrade,
}: PlanCardProps) {
  return (
    <li>
      <strong>{plan.name}</strong>
      {current && " (your plan)"}
      <br />
      {describeJobBoards(plan.job_board_count)},{" "}
      {plan.price_usd_per_month === null ? (
        "Pricing unavailable"
      ) : (
        <Price amountUsd={plan.price_usd_per_month} suffix=" / month" />
      )}
      {upgradable && (
        <>
          <br />
          <button
            type="button"
            onClick={() => onUpgrade(plan.id)}
            disabled={!paymentsEnabled || busy}
          >
            {paymentsEnabled ? `Upgrade to ${plan.name}` : "Upgrades open soon"}
          </button>
        </>
      )}
      <br />
      {describeCredits(plan.monthly_credits)}
      <br />
      <TimeSavedLine credits={plan.monthly_credits} perMonth />
    </li>
  );
}
