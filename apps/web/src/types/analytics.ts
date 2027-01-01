import type { MessageDescriptor, MessageKey } from "@/types/i18n";

export type AnalyticsPeriod = "7d" | "30d" | "90d" | "all";

export interface Analytics {
    period: string;
    jobs_analyzed: number;
    skill_match_percent: number | null;
    actioned_rate_percent: number | null;
    minutes_saved: number;
    cash_saved: number;
    currency: string;
    currency_symbol: string;
    average_score: number | null;
    truncated: boolean;
}

export interface Kpi {
    id: string;
    label: MessageKey;
    hint: MessageKey;
    /** Plain text (numbers, money) or a translated message (durations, "no data"). */
    value: string | MessageDescriptor;
    prefix?: string;
    color?: string;
}

export interface AnalyticsKpiCardProps {
    kpi: Kpi;
}
