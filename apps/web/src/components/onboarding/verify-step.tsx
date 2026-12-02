"use client";

import { useState } from "react";

import { useResendCooldown } from "@/hooks/use-resend-cooldown";
import { useTranslation } from "@/hooks/use-translation";
import { useVerificationPolling } from "@/hooks/use-verification-polling";
import { sendVerificationEmail } from "@/services/auth/send-verification-email";
import { useAuthStore } from "@/stores/auth/auth-store";

export function VerifyStep() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const { remaining, start } = useResendCooldown();
    const [message, setMessage] = useState("");
    useVerificationPolling(true);

    async function handleResend() {
        try {
            await sendVerificationEmail();
            start();
            setMessage(t("onboarding.verify.sent"));
        } catch (err) {
            setMessage(err instanceof Error ? err.message : t("onboarding.verify.failed"));
        }
    }

    return (
        <div>
            <h2>{t("onboarding.verify.title")}</h2>
            <p>{t("onboarding.verify.message", { email: user?.email ?? "" })}</p>
            <button type="button" onClick={handleResend} disabled={remaining > 0}>
                {remaining > 0 ? t("onboarding.verify.resendIn", { seconds: remaining }) : t("onboarding.verify.resend")}
            </button>
            {message && <p>{message}</p>}
        </div>
    );
}