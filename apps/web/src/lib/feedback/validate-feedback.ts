import { MAX_QUOTE_LENGTH, MAX_SUGGESTIONS_LENGTH } from "@/constants/feedback";
import type { MessageDescriptor } from "@/types/i18n";
import type { FeedbackInput } from "@/types/feedback";

/** Returns a message for the first problem found, or null when the feedback can be sent. */
export function validateFeedback(input: FeedbackInput): MessageDescriptor | null {
    const quote = input.quote.trim();
    const suggestions = input.internal_suggestions.trim();

    if (!quote && !suggestions) {
        return { key: "app.feedback.writeSomething" };
    }
    if (quote.length > MAX_QUOTE_LENGTH) {
        return { key: "app.feedback.testimonialTooLong", params: { max: MAX_QUOTE_LENGTH } };
    }
    if (suggestions.length > MAX_SUGGESTIONS_LENGTH) {
        return { key: "app.feedback.suggestionsTooLong", params: { max: MAX_SUGGESTIONS_LENGTH } };
    }
    if (quote && !input.consent) {
        return { key: "app.feedback.consentRequired" };
    }
    return null;
}