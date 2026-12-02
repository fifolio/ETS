"use client";

import { VerifyEmailStatus } from "@/components/auth/verify-email-status";
import { useTranslation } from "@/hooks/use-translation";

export default function VerifyPage() {
    const { t } = useTranslation();
    return (
        <main>
            <h1>{t("onboarding.verify.title")}</h1>
            <VerifyEmailStatus />
        </main>
    );
}