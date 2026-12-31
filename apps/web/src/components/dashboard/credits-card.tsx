"use client";

import Link from "next/link";

import { LocalizedText } from "@/components/i18n/localized-text";
import { TimeSavedLine } from "@/components/billing/time-saved-line";
import { TopUpButton } from "@/components/settings/top-up-button";
import { useAccountSummary } from "@/hooks/use-account-summary";
import { useCredits } from "@/hooks/use-credits";
import { useTranslation } from "@/hooks/use-translation";
import { countEvaluationsLeft } from "@/lib/credits/count-evaluations-left";
import { describeRenewsAt } from "@/lib/credits/describe-renews-at";
import { getCreditsState } from "@/lib/credits/get-credits-state";

const TOP_PLAN = "urgent";

export function CreditsCard() {
    const { t } = useTranslation();
    const { credits, error: creditsError } = useCredits();
    const { summary, error: summaryError } = useAccountSummary();
    const error = summaryError || creditsError;

    return (
        <section>
            <h2>{t("app.dashboard.credits.title")}</h2>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!error && (!summary || !credits) && <p>{t("common.loading")}</p>}
            {summary && !summary.verified && <p>{t("app.dashboard.credits.unverified")}</p>}
            {summary?.verified && credits && (
                <Verified
                    total={summary.credits_total ?? credits.total}
                    usedToday={summary.credits_used_today ?? 0}
                    cost={credits.credits_per_evaluation}
                    renewsAt={credits.renews_at}
                    canUpgrade={summary.plan !== TOP_PLAN}
                />
            )}
        </section>
    );
}

interface VerifiedProps {
    total: number;
    usedToday: number;
    cost: number;
    renewsAt: string | null;
    canUpgrade: boolean;
}

function Verified({ total, usedToday, cost, renewsAt, canUpgrade }: VerifiedProps) {
    const { t } = useTranslation();
    const state = getCreditsState(total, cost);
    const renewal = renewsAt ? describeRenewsAt(renewsAt) : null;

    return (
        <>
            <p>{t("app.dashboard.credits.left")} <strong>{total}</strong></p>
            <p>{t("app.dashboard.credits.evaluationsLeft", { evaluations: countEvaluationsLeft(total, cost) })}</p>
            <p>{t("app.dashboard.credits.usedToday")} <strong>{usedToday}</strong></p>
            <p><TimeSavedLine credits={usedToday} pastTense /></p>
            {state === "empty" && <p role="alert">{t("app.dashboard.credits.empty")}</p>}
            {state === "low" && <p>{t("app.dashboard.credits.low")}</p>}
            {renewal && <p><LocalizedText message={renewal} /></p>}
            <TopUpButton />
            {canUpgrade && <Link href="/settings">{t("app.dashboard.credits.upgrade")}</Link>}
            {" "}
            <Link href="/settings">{t("app.dashboard.credits.manage")}</Link>
        </>
    );
}
