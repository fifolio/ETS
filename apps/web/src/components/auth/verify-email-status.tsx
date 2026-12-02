"use client";

import Link from "next/link";

import { useTranslation } from "@/hooks/use-translation";
import { useVerifyEmail } from "@/hooks/use-verify-email";

export function VerifyEmailStatus() {
    const { t } = useTranslation();
    const status = useVerifyEmail();

    if (status === "working") {
        return <p>{t("auth.verify.working")}</p>;
    }
    if (status === "done") {
        return (
            <p>
                {t("auth.verify.done")} <Link href="/setup">{t("auth.verify.continue")}</Link>
            </p>
        );
    }
    return (
        <p role="alert">
            {t("auth.verify.failed")} <Link href="/profile">{t("auth.verify.profileLink")}</Link>
        </p>
    );
}