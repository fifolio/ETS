"use client";

import { formatCash } from "@/lib/format/format-cash";
import { formatCount } from "@/lib/format/format-count";
import { formatHours } from "@/lib/format/format-hours";
import { useTranslation } from "@/hooks/use-translation";
import type { SiteTotalsProps } from "@/types/stats";

export function SiteTotalsSection({ totals }: SiteTotalsProps) {
    const { t } = useTranslation();
    return (
        <section>
            <h2>{t("app.home.statisticsTitle")}</h2>
            <ul>
                <li>{formatCount(totals.total_users)} {t("app.home.users")}</li>
                <li>{formatCount(totals.total_evaluations)} {t("app.home.jobsEvaluated")}</li>
                <li>{formatHours(totals.total_hours_saved, t)} {t("app.home.saved")}</li>
                <li>{formatCash(totals.total_cash_saved_usd)} {t("app.home.reclaimed")}</li>
            </ul>
        </section>
    );
}