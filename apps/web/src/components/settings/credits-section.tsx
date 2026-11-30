"use client";

import { useCredits } from "@/hooks/use-credits";
import { countEvaluationsLeft } from "@/lib/credits/count-evaluations-left";
import { describeRenewsAt } from "@/lib/credits/describe-renews-at";
import { TimeSavedLine } from "../billing/time-saved-line";
import { TopUpButton } from "./top-up-button";

export function CreditsSection() {
  const { credits, error } = useCredits();

  return (
    <section>
      <h2>Credits</h2>
      {error && <p role="alert">{error}</p>}
      {!credits && !error && <p>Loading...</p>}
      {credits && (
        <>
          <p>
            {credits.total} credits (about{" "}
            {countEvaluationsLeft(credits.total, credits.credits_per_evaluation)} evaluations)
            <br />
            <TimeSavedLine credits={credits.total} />
          </p>
          <ul>
            <li>Monthly allowance: {credits.subscription}</li>
            <li>Welcome bonus: {credits.promotional}</li>
            <li>Purchased: {credits.purchased}</li>
          </ul>
          {describeRenewsAt(credits.renews_at) && <p>{describeRenewsAt(credits.renews_at)}</p>}
          <p>
            Credits are used in this order: monthly allowance, welcome bonus,
            purchased. The monthly allowance resets each billing period and
            doesn&apos;t roll over. The welcome bonus (25 credits, granted once per
            account) and purchased credits don&apos;t expire. An evaluation costs{" "}
            {credits.credits_per_evaluation} credit, and a job page you already
            evaluated costs nothing.
          </p>
          <TopUpButton />
        </>
      )}
    </section>
  );
}
