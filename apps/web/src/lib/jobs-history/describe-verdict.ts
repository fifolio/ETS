import type { MessageKey } from "@/types/i18n";

export function describeVerdict(verdict: string): MessageKey {
    return verdict === "smash" ? "app.history.verdictFilter.smash" : "app.history.verdictFilter.pass";
}

export function describeAction(action: string | null): MessageKey {
    if (action === "applied") return "app.history.actionFilter.applied";
    if (action === "skipped") return "app.history.actionFilter.skipped";
    return "app.history.actionFilter.none";
}
