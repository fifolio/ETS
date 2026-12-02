"use client";

import { useFeedbackStore } from "@/stores/feedback/feedback-store";
import { useTranslation } from "@/hooks/use-translation";

export function FeedbackThanks() {
    const { t } = useTranslation();
    const dismiss = useFeedbackStore((state) => state.dismiss);

    return (
        <div>
            <h2 id="feedback-title">{t("app.feedback.thanks")}</h2>
            <p>{t("app.feedback.received")}</p>
            <button type="button" onClick={dismiss}>
                {t("app.feedback.close")}
            </button>
        </div>
    );
}