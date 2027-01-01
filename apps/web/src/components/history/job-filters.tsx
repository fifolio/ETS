import { useEffect, useState } from "react";

import { FilterSelect } from "@/components/settings/filter-select";
import { useTranslation } from "@/hooks/use-translation";
import {
    DEFAULT_JOB_FILTERS,
    JOB_ACTION_OPTIONS,
    JOB_PERIOD_OPTIONS,
    JOB_VERDICT_OPTIONS,
} from "@/lib/jobs-history/filter-options";
import type { JobFiltersProps } from "@/types/jobs-history";

export function JobFilters({ filters, onChange }: JobFiltersProps) {
    const { t } = useTranslation();
    // The two text boxes apply on "Search", so we don't ask the server on every key press.
    const [board, setBoard] = useState(filters.board);
    const [q, setQ] = useState(filters.q);

    useEffect(() => {
        setBoard(filters.board);
        setQ(filters.q);
    }, [filters.board, filters.q]);

    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onChange({ ...filters, board, q });
            }}
        >
            <p>
                <FilterSelect
                    label="app.history.filterVerdict"
                    value={filters.verdict}
                    options={JOB_VERDICT_OPTIONS}
                    onChange={(verdict) => onChange({ ...filters, verdict })}
                />{" "}
                <FilterSelect
                    label="app.history.filterAction"
                    value={filters.action}
                    options={JOB_ACTION_OPTIONS}
                    onChange={(action) => onChange({ ...filters, action })}
                />{" "}
                <FilterSelect
                    label="app.history.filterPeriod"
                    value={filters.period}
                    options={JOB_PERIOD_OPTIONS}
                    onChange={(period) => onChange({ ...filters, period })}
                />
            </p>
            <p>
                <label>
                    {t("app.history.filterBoard")}{" "}
                    <input
                        value={board}
                        placeholder={t("app.history.boardPlaceholder")}
                        onChange={(event) => setBoard(event.target.value)}
                    />
                </label>{" "}
                <label>
                    {t("app.history.filterSearch")}{" "}
                    <input value={q} onChange={(event) => setQ(event.target.value)} />
                </label>{" "}
                <button type="submit">{t("app.history.search")}</button>{" "}
                <button type="button" onClick={() => onChange(DEFAULT_JOB_FILTERS)}>
                    {t("app.history.clearFilters")}
                </button>
            </p>
        </form>
    );
}
