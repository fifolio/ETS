"use client";

import { THEMES } from "@/constants/account-defaults";
import { THEME_LABELS } from "@/constants/theme-labels";
import { useSaveAccountPref } from "@/hooks/use-save-account-pref";
import { useTranslation } from "@/hooks/use-translation";
import { readAccountPrefs } from "@/lib/account/read-account-prefs";
import { useAuthStore } from "@/stores/auth/auth-store";
import { LocalizedText } from "@/components/i18n/localized-text";

export function AppearanceSection() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const { save, busy, message, error } = useSaveAccountPref();

    if (!user) {
        return null;
    }
    const { theme } = readAccountPrefs(user);

    return (
        <section>
            <h2>{t("app.appearance.title")}</h2>
            <fieldset disabled={busy}>
                <legend>{t("app.appearance.theme")}</legend>
                {THEMES.map((option) => (
                    <label key={option}>
                        <input
                            type="radio"
                            name="theme"
                            value={option}
                            checked={theme === option}
                            onChange={() => save({ theme: option })}
                        />{" "}
                        {t(THEME_LABELS[option])}{" "}
                    </label>
                ))}
            </fieldset>
            <p>{t("app.appearance.description")}</p>
            {message && <p><LocalizedText message={message} /></p>}
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </section>
    );
}