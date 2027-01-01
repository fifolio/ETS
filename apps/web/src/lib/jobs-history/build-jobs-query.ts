import type { JobFilters } from "@/types/jobs-history";

/** The query string for GET /history. "all" and empty values are left out. */
export function buildJobsQuery(page: number, filters: JobFilters): string {
    const params = new URLSearchParams({ page: String(page) });
    if (filters.verdict !== "all") params.set("verdict", filters.verdict);
    if (filters.action !== "all") params.set("action", filters.action);
    if (filters.period !== "all") params.set("period", filters.period);
    if (filters.board.trim()) params.set("board", filters.board.trim());
    if (filters.q.trim()) params.set("q", filters.q.trim());
    return `?${params.toString()}`;
}
