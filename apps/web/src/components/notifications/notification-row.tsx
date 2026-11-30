import { formatTimeAgo } from "@/lib/notifications/format-time-ago";
import type { NotificationRowProps } from "@/types/notifications";

import { NotificationIcon } from "./notification-icon";

export function NotificationRow({ item, nowMs }: NotificationRowProps) {
  return (
    <li data-importance={item.importance}>
      <NotificationIcon kind={item.kind} /> {item.message} <small>{formatTimeAgo(item.created_at, nowMs)}</small>
      {!item.is_read && <strong> New</strong>}
    </li>
  );
}