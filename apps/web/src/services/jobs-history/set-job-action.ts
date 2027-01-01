import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";

/** Marks a job applied or skipped. `null` clears the mark. */
export async function setJobAction(id: string, action: string | null): Promise<void> {
    const response = await apiFetch(`/history/${encodeURIComponent(id)}/action`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
    });
    if (!response.ok) {
        throw await readApiError(response);
    }
}
