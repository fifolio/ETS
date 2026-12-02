"use client";

import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";

import { ResendVerificationButton } from "./resend-verification-button";

export function AccountSection() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return null;
    }
    return (
        <section>
            <h2>{t("app.settings.account.title")}</h2>
            <p>{t("app.account.name")} {user.name}</p>
            <p>{t("app.account.email")} {user.email}</p>
            <p>
                {t("app.account.emailVerification")}{" "}
                {user.emailVerification ? t("app.account.verified") : t("app.account.notVerified")}
            </p>
            {!user.emailVerification && <ResendVerificationButton />}
        </section>
    );
}