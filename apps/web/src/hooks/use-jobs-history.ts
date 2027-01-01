import { useCallback, useMemo, useState } from "react";

import { useBillingData } from "@/hooks/use-billing-data";
import { applyMarks } from "@/lib/jobs-history/apply-marks";
import { DEFAULT_JOB_FILTERS } from "@/lib/jobs-history/filter-options";
import { getJobsHistory } from "@/services/jobs-history/get-jobs-history";
import type { JobFilters, JobMarks } from "@/types/jobs-history";

export function useJobsHistory() {
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState<JobFilters>(DEFAULT_JOB_FILTERS);
    const [marks, setMarks] = useState<JobMarks>({});
    const load = useCallback(() => getJobsHistory(page, filters), [page, filters]);
    const { data, error } = useBillingData(load, "app.errors.loadJobsHistory");
    const items = useMemo(() => (data ? applyMarks(data.items, marks) : null), [data, marks]);

    function changeFilters(next: JobFilters) {
        setFilters(next);
        setPage(1); // a new filter starts again at the first page
    }

    function remember(id: string, action: string | null) {
        setMarks((current) => ({ ...current, [id]: action }));
    }

    return { data, items, error, filters, setPage, changeFilters, remember };
}
