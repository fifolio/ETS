"use client";

import { useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { sendVerificationEmail } from "@/services/auth/send-verification-email";
import { LocalizedText } from "@/components/i18n/localized-text";

export function ResendVerificationButton() {
    const { t } = useTranslation();
    const [message, setMessage] = useState("");

    async function handleClick() {
        try {
            await sendVerificationEmail();
            setMessage("app.settings.resendVerification.sent");
        } catch (err) {
            setMessage(err instanceof Error ? err.message : "app.settings.resendVerification.failed");
        }
    }

    return (
        <>
            <button type="button" onClick={handleClick}>
                {t("app.settings.resendVerification.button")}
            </button>
            {message && <p><LocalizedText message={message} /></p>}
        </>
    );
}