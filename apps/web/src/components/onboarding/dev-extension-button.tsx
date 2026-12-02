"use client";

import { useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { registerDevExtension } from "@/services/extensions/register-dev-extension";
import { useOnboardingStore } from "@/stores/onboarding/onboarding-store";

/** Development only: does what the extension will do after the user logs in. */
export function DevExtensionButton() {
    const { t } = useTranslation();
    const load = useOnboardingStore((state) => state.load);
    const [message, setMessage] = useState("");

    async function handleClick() {
        setMessage("");
        try {
            await registerDevExtension();
            await load();
        } catch (err) {
            setMessage(err instanceof Error ? err.message : t("onboarding.dev.failed"));
        }
    }

    return (
        <div>
            <p>{t("onboarding.dev.note")}</p>
            <button type="button" onClick={handleClick}>
                {t("onboarding.dev.button")}
            </button>
            {message && <p role="alert">{message}</p>}
        </div>
    );
}