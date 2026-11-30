import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";

export async function getUnreadCount(): Promise<number> {
  const response = await apiFetch("/notifications/unread-count");
  if (!response.ok) {
    throw await readApiError(response);
  }
  const body: { unread_count: number } = await response.json();
  return body.unread_count;
}