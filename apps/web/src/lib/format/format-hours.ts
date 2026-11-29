import { formatDuration } from "@/lib/time-saved/format-duration";

export function formatHours(value: number): string {
    return formatDuration(value * 60);
}