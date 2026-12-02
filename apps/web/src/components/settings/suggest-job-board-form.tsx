"use client";

import {
    MAX_COUNTRY_LENGTH,
    MAX_NAME_LENGTH,
    MAX_NOTES_LENGTH,
    MAX_URL_LENGTH,
} from "@/constants/suggestions";
import { useSuggestionForm } from "@/hooks/use-suggestion-form";
import { useTranslation } from "@/hooks/use-translation";
import { describeRemaining } from "@/lib/job-boards/describe-remaining";
import { LocalizedText } from "@/components/i18n/localized-text";

export function SuggestJobBoardForm() {
    const { t } = useTranslation();
    const { receipt, version, busy, error, handleSubmit } = useSuggestionForm();

    return (
        <form key={version} onSubmit={handleSubmit}>
            <label>
                {t("app.settings.suggestBoard.name")} <input name="name" required maxLength={MAX_NAME_LENGTH} />
            </label>
            <br />
            <label>
                {t("app.settings.suggestBoard.mainUrl")}{" "}
                <input name="url" type="url" required maxLength={MAX_URL_LENGTH} />
            </label>
            <br />
            <label>
                {t("app.settings.suggestBoard.exampleUrl")}{" "}
                <input name="exampleUrl" type="url" required maxLength={MAX_URL_LENGTH} />
            </label>
            <br />
            <label>
                {t("app.settings.suggestBoard.country")} <input name="country" required maxLength={MAX_COUNTRY_LENGTH} />
            </label>
            <br />
            <label>
                {t("app.settings.suggestBoard.notes")}{" "}
                <textarea name="notes" maxLength={MAX_NOTES_LENGTH} rows={3} />
            </label>
            <br />
            <button type="submit" disabled={busy}>
                {t("app.settings.suggestBoard.submit")}
            </button>
            {receipt && (
                <p>
                    {t("app.settings.suggestBoard.thanks")}{" "}
                    <LocalizedText message={describeRemaining(receipt.remaining_today)} />
                </p>
            )}
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </form>
    );
}