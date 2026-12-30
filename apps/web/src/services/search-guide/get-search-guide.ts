import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { SearchGuide } from "@/types/search-guide";

/** Read the user's guide. The API makes the first one for free when there is none yet. */
export async function getSearchGuide(): Promise<SearchGuide> {
    const response = await apiFetch("/search-guide");
    if (!response.ok) {
        throw await readApiError(response);
    }
    return response.json();
}
