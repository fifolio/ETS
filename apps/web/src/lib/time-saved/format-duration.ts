import type { TranslateFunction } from "@/types/i18n";

export function formatDuration(totalMinutes: number, t: TranslateFunction): string {
  const totalSeconds = Math.max(0, Math.round(totalMinutes * 60));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts: string[] = [];

  if (hours > 0) {
    parts.push(t(hours === 1 ? "app.duration.hour" : "app.duration.hours", { count: hours }));
  }
  if (minutes > 0) {
    parts.push(t(minutes === 1 ? "app.duration.minute" : "app.duration.minutes", { count: minutes }));
  }
  if (seconds > 0) {
    parts.push(t(seconds === 1 ? "app.duration.second" : "app.duration.seconds", { count: seconds }));
  }

  if (parts.length === 0) {
    return t("app.duration.zero");
  }
  if (parts.length === 1) {
    return parts[0];
  }
  if (parts.length === 2) {
    return t("app.duration.joinTwo", { first: parts[0], second: parts[1] });
  }
  return t("app.duration.joinThree", { first: parts[0], second: parts[1], third: parts[2] });
}