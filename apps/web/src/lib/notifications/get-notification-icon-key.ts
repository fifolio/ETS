import { NOTIFICATION_ICON_KEYS } from "@/lib/notifications/notification-icon-keys";
import type { NotificationIconKey } from "@/types/notifications";

export function getNotificationIconKey(kind: string): NotificationIconKey {
  return NOTIFICATION_ICON_KEYS[kind] ?? "info";
}