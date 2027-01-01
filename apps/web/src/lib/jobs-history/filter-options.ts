import type {
    JobActionFilter,
    JobFilterOptions,
    JobFilters,
    JobPeriodFilter,
    JobVerdictFilter,
} from "@/types/jobs-history";

export const JOB_VERDICT_OPTIONS: JobFilterOptions<JobVerdictFilter> = [
    { value: "all", label: "app.history.verdictFilter.all" },
    { value: "smash", label: "app.history.verdictFilter.smash" },
    { value: "pass", label: "app.history.verdictFilter.pass" },
];

export const JOB_ACTION_OPTIONS: JobFilterOptions<JobActionFilter> = [
    { value: "all", label: "app.history.actionFilter.all" },
    { value: "applied", label: "app.history.actionFilter.applied" },
    { value: "skipped", label: "app.history.actionFilter.skipped" },
    { value: "none", label: "app.history.actionFilter.none" },
];

export const JOB_PERIOD_OPTIONS: JobFilterOptions<JobPeriodFilter> = [
    { value: "all", label: "app.history.periodFilter.all" },
    { value: "7d", label: "app.history.periodFilter.7d" },
    { value: "30d", label: "app.history.periodFilter.30d" },
    { value: "90d", label: "app.history.periodFilter.90d" },
];

export const DEFAULT_JOB_FILTERS: JobFilters = { verdict: "all", action: "all", period: "all", board: "", q: "" };
