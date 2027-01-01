import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { Analytics, AnalyticsPeriod } from "@/types/analytics";

export async function getAnalytics(period: AnalyticsPeriod): Promise<Analytics> {
    const response = await apiFetch(`/analytics?period=${period}`);
    if (!response.ok) {
        throw await readApiError(response);
    }
    return response.json();
}
