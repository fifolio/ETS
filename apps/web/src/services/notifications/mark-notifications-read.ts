import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";

export async function markNotificationsRead(): Promise<number> {
  const response = await apiFetch("/notifications/read-all", { method: "POST" });
  if (!response.ok) {
    throw await readApiError(response);
  }
  const body: { marked: number } = await response.json();
  return body.marked;
}