import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { EvaluationDetail } from "@/types/jobs-history";

export async function getJobDetail(id: string): Promise<EvaluationDetail> {
    const response = await apiFetch(`/history/${encodeURIComponent(id)}`);
    if (!response.ok) {
        throw await readApiError(response);
    }
    return response.json();
}
