import { calculateMinutesSaved } from "@/lib/time-saved/calculate-minutes-saved";
import { formatDuration } from "@/lib/time-saved/format-duration";
import type { TranslateFunction } from "@/types/i18n";
import type { TimeSavedConfig } from "@/types/time-saved";

export function describeTimeSaved(
  credits: number,
  config: TimeSavedConfig,
  perMonth: boolean,
  t: TranslateFunction,
  pastTense = false,
): string {
  const duration = formatDuration(calculateMinutesSaved(credits, config), t);
  const key = perMonth ? "app.timeSaved.perMonth" : pastTense ? "app.timeSaved.today" : "app.timeSaved.default";
  return t(key, { duration });
}