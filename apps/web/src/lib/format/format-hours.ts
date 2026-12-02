import { formatDuration } from "@/lib/time-saved/format-duration";
import type { TranslateFunction } from "@/types/i18n";

export function formatHours(value: number, t: TranslateFunction): string {
    return formatDuration(value * 60, t);
}