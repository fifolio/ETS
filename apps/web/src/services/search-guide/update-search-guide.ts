import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { SearchGuide } from "@/types/search-guide";

/** Make a new guide. The API charges the credit and refunds it when something fails. */
export async function updateSearchGuide(): Promise<SearchGuide> {
    const response = await apiFetch("/search-guide/update", { method: "POST" });
    if (!response.ok) {
        throw await readApiError(response);
    }
    return response.json();
}
