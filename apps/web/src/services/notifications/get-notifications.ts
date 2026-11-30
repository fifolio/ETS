import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import { buildNotificationsQuery } from "@/lib/notifications/build-notifications-query";
import type { NotificationPage } from "@/types/notifications";

export async function getNotifications(cursor: string | null): Promise<NotificationPage> {
  const response = await apiFetch(`/notifications${buildNotificationsQuery(cursor)}`);
  if (!response.ok) {
    throw await readApiError(response);
  }
  return response.json();
}