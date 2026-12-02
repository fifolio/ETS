"use client";

import { MAX_QUOTE_LENGTH, MAX_SUGGESTIONS_LENGTH } from "@/constants/feedback";
import { useFeedbackForm } from "@/hooks/use-feedback-form";
import { useTranslation } from "@/hooks/use-translation";
import { useFeedbackStore } from "@/stores/feedback/feedback-store";
import { LocalizedText } from "@/components/i18n/localized-text";

export function FeedbackForm() {
    const { t } = useTranslation();
    const dismiss = useFeedbackStore((state) => state.dismiss);
    const form = useFeedbackForm();

    return (
        <form onSubmit={form.handleSubmit}>
            <h2 id="feedback-title">{t("app.feedback.title")}</h2>
            <p>{t("app.feedback.intro")}</p>

            <label>
                {t("app.feedback.testimonial", { max: MAX_QUOTE_LENGTH })}
                <br />
                <textarea
                    value={form.quote}
                    onChange={(event) => form.setQuote(event.target.value)}
                    maxLength={MAX_QUOTE_LENGTH}
                    rows={4}
                />
            </label>
            <p>
                {form.quote.length}/{MAX_QUOTE_LENGTH}
            </p>
            <label>
                <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(event) => form.setConsent(event.target.checked)}
                />{" "}
                {t("app.feedback.consent")}
            </label>

            <p>
                <label>
                    {t("app.feedback.suggestions")}
                    <br />
                    <textarea
                        value={form.suggestions}
                        onChange={(event) => form.setSuggestions(event.target.value)}
                        maxLength={MAX_SUGGESTIONS_LENGTH}
                        rows={4}
                    />
                </label>
            </p>

            <button type="submit" disabled={form.busy}>
                {t("app.feedback.send")}
            </button>{" "}
            <button type="button" onClick={dismiss}>
                {t("app.feedback.maybeLater")}
            </button>
            {form.error && <p role="alert"><LocalizedText message={form.error} /></p>}
        </form>
    );
}