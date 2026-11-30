import { formatDate } from "@/lib/format/format-date";

export function formatTimeAgo(createdAt: string | null, nowMs: number, timeZone?: string): string {
  const time = createdAt ? new Date(createdAt).getTime() : Number.NaN;
  if (Number.isNaN(time)) {
    return "";
  }
  const seconds = Math.max(0, Math.floor((nowMs - time) / 1000));
  if (seconds < 60) {
    return "just now";
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes} min ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} h ago`;
  }
  const days = Math.floor(hours / 24);
  return days < 7 ? `${days} d ago` : formatDate(createdAt, "", timeZone);
}