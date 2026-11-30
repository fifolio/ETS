import type { NotificationItem } from "@/types/notifications";

/** Older notifications after the ones already shown, without showing any twice. */
export function mergeNotifications(shown: NotificationItem[], older: NotificationItem[]): NotificationItem[] {
  const seen = new Set(shown.map((item) => item.id));
  return [...shown, ...older.filter((item) => !seen.has(item.id))];
}