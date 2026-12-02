"use client";

import { DEV_TOOLS_ENABLED, EXTENSION_DOWNLOAD_URL } from "@/constants/extension";
import { useExtensionPolling } from "@/hooks/use-extension-polling";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";

import { DevExtensionButton } from "./dev-extension-button";

export function ExtensionStep() {
    const { t } = useTranslation();
    const email = useAuthStore((state) => state.user?.email);
    useExtensionPolling(true);

    return (
        <div>
            <h2>{t("onboarding.extension.title")}</h2>
            <ol>
                <li>
                    {EXTENSION_DOWNLOAD_URL ? (
                        <a href={EXTENSION_DOWNLOAD_URL}>{t("onboarding.extension.download")}</a>
                    ) : (
                        t("onboarding.extension.notPublished")
                    )}
                </li>
                <li>{t("onboarding.extension.login", { email: email ?? "" })}</li>
            </ol>
            <p>{t("onboarding.extension.auto")}</p>
            {DEV_TOOLS_ENABLED && <DevExtensionButton />}
        </div>
    );
}