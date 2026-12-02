"use client";

import Link from "next/link";
import { Suspense } from "react";

import { useResetPassword } from "@/hooks/use-reset-password";
import { useTranslation } from "@/hooks/use-translation";
import { LocalizedText } from "@/components/i18n/localized-text";

function ResetForm() {
    const { t } = useTranslation();
    const { busy, done, error, hasToken, handleSubmit } = useResetPassword();

    if (!hasToken) {
        return (
            <main>
                <h1>{t("auth.reset.invalid.title")}</h1>
                <p>{t("auth.reset.invalid.message")}</p>
                <p>
                    <Link href="/forgot-password">{t("auth.reset.invalid.link")}</Link>
                </p>
            </main>
        );
    }

    if (done) {
        return (
            <main>
                <h1>{t("auth.reset.done.title")}</h1>
                <p>{t("auth.reset.done.message")}</p>
            </main>
        );
    }

    return (
        <main>
            <h1>{t("auth.reset.title")}</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    {t("auth.reset.password")}{" "}
                    <input name="password" type="password" required minLength={8} autoComplete="new-password" autoFocus />
                </label>
                <br />
                <label>
                    {t("auth.reset.confirmPassword")}{" "}
                    <input name="confirmPassword" type="password" required autoComplete="new-password" />
                </label>
                <br />
                <button type="submit" disabled={busy}>
                    {t("auth.reset.submit")}
                </button>
                {error && <p role="alert"><LocalizedText message={error} /></p>}
            </form>
        </main>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense>
            <ResetForm />
        </Suspense>
    );
}