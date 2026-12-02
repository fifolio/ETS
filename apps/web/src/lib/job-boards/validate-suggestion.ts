import { MIN_NAME_LENGTH } from "@/constants/suggestions";
import { getSiteHost } from "@/lib/job-boards/get-site-host";
import { parseWebAddress } from "@/lib/job-boards/parse-web-address";
import type { MessageDescriptor } from "@/types/i18n";
import type { SuggestionInput } from "@/types/suggestions";

/** Returns a message for the first problem found, or null when the suggestion can be sent. */
export function validateSuggestion(input: SuggestionInput): MessageDescriptor | null {
    if (input.name.trim().length < MIN_NAME_LENGTH) {
        return { key: "app.settings.suggestBoard.nameRequired" };
    }
    const url = parseWebAddress(input.url);
    if (!url) {
        return { key: "app.settings.suggestBoard.invalidUrl" };
    }
    if (input.example_url) {
        const example = parseWebAddress(input.example_url);
        if (!example) {
            return { key: "app.settings.suggestBoard.invalidExampleUrl" };
        }
        if (getSiteHost(example) !== getSiteHost(url)) {
            return { key: "app.settings.suggestBoard.differentWebsite" };
        }
    }
    return null;
}