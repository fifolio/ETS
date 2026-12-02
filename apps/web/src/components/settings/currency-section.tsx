"use client";

import { useCurrencies } from "@/hooks/use-currencies";
import { useSaveAccountPref } from "@/hooks/use-save-account-pref";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";
import { LocalizedText } from "@/components/i18n/localized-text";

export function CurrencySection() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const { currencies, error: loadError } = useCurrencies();
    const { save, busy, message, error } = useSaveAccountPref();

    if (!user) return null;

    const prefs = user.prefs as Record<string, unknown>;
    const saved = typeof prefs.currency === "string" ? prefs.currency : "usd";

    return (
        <section>
            <h2>{t("app.settings.currency.title")}</h2>
            {loadError && <p role="alert"><LocalizedText message={loadError} /></p>}
            {!currencies && !loadError && <p>{t("common.loading")}</p>}
            {currencies && (
                <label>
                    {t("app.settings.currency.display")}{" "}
                    <select value={saved} disabled={busy} onChange={(e) => save({ currency: e.target.value } as never)}>
                        {currencies.map((c) => (
                            <option key={c.code} value={c.code}>
                                {c.symbol} {c.name} ({c.code.toUpperCase()})
                            </option>
                        ))}
                    </select>
                </label>
            )}
            <p>{t("app.settings.currency.description")}</p>
            {message && <p><LocalizedText message={message} /></p>}
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </section>
    );
}