"use client";

import { useTranslation } from "@/hooks/use-translation";
import { describeNotificationMessage } from "@/lib/notifications/describe-notification-message";
import { formatTimeAgo } from "@/lib/notifications/format-time-ago";
import type { NotificationRowProps } from "@/types/notifications";

import { LocalizedText } from "../i18n/localized-text";
import { NotificationIcon } from "./notification-icon";

export function NotificationRow({ item, nowMs }: NotificationRowProps) {
  const { t } = useTranslation();
  return (
    <li data-importance={item.importance}>
      <NotificationIcon kind={item.kind} />{" "}
      {describeNotificationMessage(item.kind, item.message, t)}{" "}
      <small><LocalizedText message={formatTimeAgo(item.created_at, nowMs)} /></small>
      {!item.is_read && <strong> {t("app.notifications.new")}</strong>}
    </li>
  );
}