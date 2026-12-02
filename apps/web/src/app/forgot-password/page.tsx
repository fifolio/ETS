"use client";

import { useForgotPassword } from "@/hooks/use-forgot-password";
import { useTranslation } from "@/hooks/use-translation";

export default function ForgotPasswordPage() {
    const { t } = useTranslation();
    const { busy, sent, error, handleSubmit } = useForgotPassword();

    if (sent) {
        return (
            <main>
                <h1>{t("auth.forgot.sent.title")}</h1>
                <p>{t("auth.forgot.sent.message")}</p>
            </main>
        );
    }

    return (
        <main>
            <h1>{t("auth.forgot.title")}</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    {t("auth.forgot.email")}{" "}
                    <input name="email" type="email" required autoComplete="email" autoFocus />
                </label>
                <br />
                <button type="submit" disabled={busy}>
                    {t("auth.forgot.submit")}
                </button>
                {error && <p role="alert">{error}</p>}
            </form>
        </main>
    );
}