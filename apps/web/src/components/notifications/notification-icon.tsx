import { getNotificationIconKey } from "@/lib/notifications/get-notification-icon-key";
import { ICON_PLACEHOLDERS } from "@/lib/notifications/icon-placeholders";
import type { NotificationIconProps } from "@/types/notifications";

/** Today a one-character placeholder. Replace the span with an SVG per `data-icon` value. */
export function NotificationIcon({ kind }: NotificationIconProps) {
  const key = getNotificationIconKey(kind);

  return (
    <span aria-hidden="true" data-icon={key}>
      [{ICON_PLACEHOLDERS[key]}]
    </span>
  );
}