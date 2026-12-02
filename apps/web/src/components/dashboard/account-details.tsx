"use client";

import { useTranslation } from "@/hooks/use-translation";
import { readProfilePrefs } from "@/lib/profile/read-profile-prefs";
import { useAuthStore } from "@/stores/auth/auth-store";

export function AccountDetails() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return null;
    }
    const { industry, role } = readProfilePrefs(user);

    return (
        <section>
            <p>{t("app.account.name")} {user.name}</p>
            <p>{t("app.account.email")} {user.email}</p>
            <p>{t("app.account.industry")} {industry || t("app.account.notSet")}</p>
            <p>{t("app.account.role")} {role || t("app.account.notSet")}</p>
        </section>
    );
}