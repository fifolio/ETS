"use client";

import { useLanguages } from "@/hooks/use-languages";
import { useSaveAccountPref } from "@/hooks/use-save-account-pref";
import { useTranslation } from "@/hooks/use-translation";
import { readAccountPrefs } from "@/lib/account/read-account-prefs";
import { describeLanguage } from "@/lib/language/describe-language";
import { useAuthStore } from "@/stores/auth/auth-store";
import { LocalizedText } from "@/components/i18n/localized-text";

export function LanguageSection() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const { languages, error: loadError } = useLanguages();
    const { save, busy, message, error } = useSaveAccountPref();

    if (!user) {
        return null;
    }
    const { language } = readAccountPrefs(user);

    return (
        <section>
            <h2>{t("app.settings.language.title")}</h2>
            {loadError && <p role="alert"><LocalizedText message={loadError} /></p>}
            {!languages && !loadError && <p>{t("common.loading")}</p>}
            {languages && (
                <label>
                    {t("app.settings.language.title")}{" "}
                    <select value={language} disabled={busy} onChange={(event) => save({ language: event.target.value })}>
                        {languages.map((item) => (
                            <option key={item.code} value={item.code}>
                                {describeLanguage(item, t)}
                            </option>
                        ))}
                    </select>
                </label>
            )}
            <p>{t("app.settings.language.description")}</p>
            {message && <p><LocalizedText message={message} /></p>}
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </section>
    );
}