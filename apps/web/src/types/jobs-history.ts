import type { MessageKey } from "@/types/i18n";
import type { FilterOption } from "@/types/history-filters";
import type { PageInfo } from "@/types/pagination";

export type JobVerdictFilter = "all" | "smash" | "pass";
export type JobActionFilter = "all" | "applied" | "skipped" | "none";
export type JobPeriodFilter = "all" | "7d" | "30d" | "90d";

export interface JobFilters {
    verdict: JobVerdictFilter;
    action: JobActionFilter;
    period: JobPeriodFilter;
    board: string;
    q: string;
}

export interface EvaluationSummary {
    id: string;
    job_title: string | null;
    job_url: string | null;
    board: string | null;
    verdict: string;
    score: number;
    summary: string | null;
    action: string | null;
    minutes_saved: number;
    created_at: string | null;
}

/** The parts of the stored result the detail view shows. */
export interface EvaluationResultView {
    summary?: string;
    matching_skills?: string[];
    missing_skills?: string[];
    red_flags?: string[];
}

export interface EvaluationDetail extends EvaluationSummary {
    result: EvaluationResultView | null;
}

export interface JobsHistoryPage extends PageInfo {
    items: EvaluationSummary[];
}

export type JobMarks = Record<string, string | null>;

export interface JobFiltersProps {
    filters: JobFilters;
    onChange: (filters: JobFilters) => void;
}

export interface JobsTableProps {
    entries: EvaluationSummary[];
    onView: (id: string) => void;
}

export interface JobDetailProps {
    id: string;
    onBack: () => void;
    onMarked: (id: string, action: string | null) => void;
}

export interface JobActionButtonsProps {
    action: string | null;
    saving: boolean;
    onMark: (action: string | null) => void;
}

export interface JobSkillListProps {
    title: MessageKey;
    items: string[] | undefined;
}

export type JobFilterOptions<T extends string> = FilterOption<T>[];
