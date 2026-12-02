"use client";

import { useDeleteAccount } from "@/hooks/use-delete-account";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";
import { LocalizedText } from "@/components/i18n/localized-text";

export function DeleteAccountSection() {
    const { t } = useTranslation();
    const email = useAuthStore((state) => state.user?.email ?? "");
    const { confirmation, setConfirmation, busy, error, handleDelete } = useDeleteAccount();
    const matches = email !== "" && confirmation.trim().toLowerCase() === email.toLowerCase();

    return (
        <section>
            <h2>{t("app.settings.deleteAccount.title")}</h2>
            <p>{t("app.settings.deleteAccount.description")}</p>
            <label>
                {t("app.settings.deleteAccount.confirm", { email })}{" "}
                <input value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
            </label>{" "}
            <button type="button" onClick={handleDelete} disabled={!matches || busy}>
                {t("app.settings.deleteAccount.button")}
            </button>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </section>
    );
}