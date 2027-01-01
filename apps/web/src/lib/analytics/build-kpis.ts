import { ANALYTICS_COLORS } from "@/constants/analytics-cues";
import type { Analytics, Kpi } from "@/types/analytics";

import { describeMinutes } from "./describe-minutes";
import { formatMoney } from "./format-money";
import { formatPercent } from "./format-percent";

const NO_DATA = { key: "app.analytics.noData" } as const;

/** The five numbers of the dashboard, in display order. */
export function buildKpis(a: Analytics): Kpi[] {
    const match = formatPercent(a.skill_match_percent);
    const actioned = formatPercent(a.actioned_rate_percent);
    return [
        {
            id: "jobs",
            label: "app.analytics.jobs.label",
            hint: "app.analytics.jobs.hint",
            value: String(a.jobs_analyzed),
        },
        {
            id: "match",
            label: "app.analytics.match.label",
            hint: "app.analytics.match.hint",
            value: match ?? NO_DATA,
            color: match ? ANALYTICS_COLORS.match : undefined,
        },
        {
            id: "actioned",
            label: "app.analytics.actioned.label",
            hint: "app.analytics.actioned.hint",
            value: actioned ?? NO_DATA,
        },
        {
            id: "time",
            label: "app.analytics.time.label",
            hint: "app.analytics.time.hint",
            value: describeMinutes(a.minutes_saved),
            prefix: a.minutes_saved > 0 ? "−" : undefined,
            color: a.minutes_saved > 0 ? ANALYTICS_COLORS.time : undefined,
        },
        {
            id: "money",
            label: "app.analytics.money.label",
            hint: "app.analytics.money.hint",
            value: formatMoney(a.cash_saved, a.currency_symbol),
            prefix: a.cash_saved > 0 ? "+" : undefined,
            color: a.cash_saved > 0 ? ANALYTICS_COLORS.money : undefined,
        },
        {
            id: "score",
            label: "app.analytics.score.label",
            hint: "app.analytics.score.hint",
            value: a.average_score === null ? NO_DATA : String(a.average_score),
        },
    ];
}
