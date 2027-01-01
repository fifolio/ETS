import type { MessageDescriptor } from "@/types/i18n";

/** "45 min" or "2 h 5 min". */
export function describeMinutes(minutes: number): MessageDescriptor {
    const total = Math.round(minutes);
    if (total < 60) {
        return { key: "app.analytics.duration.minutes", params: { minutes: total } };
    }
    return {
        key: "app.analytics.duration.hours",
        params: { hours: Math.floor(total / 60), minutes: total % 60 },
    };
}
