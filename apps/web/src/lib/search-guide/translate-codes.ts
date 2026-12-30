import type { I18nContextValue, MessageKey } from "@/types/i18n";

/** Turn the API's filter codes into the user's language. A code we don't know is shown as it is. */
export function translateCodes(
    t: I18nContextValue["t"],
    labels: Record<string, MessageKey>,
    codes: string[],
): string[] {
    return codes.map((code) => (labels[code] ? t(labels[code]) : code));
}
