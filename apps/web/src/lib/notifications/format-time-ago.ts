import { formatDate } from "@/lib/format/format-date";
import type { MessageDescriptor, UserMessage } from "@/types/i18n";

export function formatTimeAgo(createdAt: string | null, nowMs: number, timeZone?: string): UserMessage {
  const time = createdAt ? new Date(createdAt).getTime() : Number.NaN;
  if (Number.isNaN(time)) {
    return "";
  }
  const seconds = Math.max(0, Math.floor((nowMs - time) / 1000));
  if (seconds < 60) {
    return "app.notifications.timeAgo.justNow";
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return { key: "app.notifications.timeAgo.minutes", params: { count: minutes } } satisfies MessageDescriptor;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return { key: "app.notifications.timeAgo.hours", params: { count: hours } };
  }
  const days = Math.floor(hours / 24);
  return days < 7
    ? { key: "app.notifications.timeAgo.days", params: { count: days } }
    : formatDate(createdAt, "", timeZone);
}