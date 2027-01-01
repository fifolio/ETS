import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import { buildJobsQuery } from "@/lib/jobs-history/build-jobs-query";
import type { JobFilters, JobsHistoryPage } from "@/types/jobs-history";

export async function getJobsHistory(page: number, filters: JobFilters): Promise<JobsHistoryPage> {
    const response = await apiFetch(`/history${buildJobsQuery(page, filters)}`);
    if (!response.ok) {
        throw await readApiError(response);
    }
    return response.json();
}
