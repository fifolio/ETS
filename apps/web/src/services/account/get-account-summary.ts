import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { AccountSummary } from "@/types/account-summary";

const MAX_OFFSET_MINUTES = 840; // the API accepts -840 to 840

export async function getAccountSummary(): Promise<AccountSummary> {
    // The browser's offset tells the API where "today" starts for this user.
    const offset = Math.max(-MAX_OFFSET_MINUTES, Math.min(MAX_OFFSET_MINUTES, new Date().getTimezoneOffset()));
    const response = await apiFetch(`/account/summary?tz_offset_minutes=${offset}`);
    if (!response.ok) {
        throw await readApiError(response);
    }
    return response.json();
}
