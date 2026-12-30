"use client";

import { useEffect, useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { describeCatalogName } from "@/lib/catalog/describe-catalog-name";
import { readProfilePrefs } from "@/lib/profile/read-profile-prefs";
import { getIndustryJobs } from "@/services/catalog/get-industry-jobs";
import { useAuthStore } from "@/stores/auth/auth-store";

interface LocalizedRoleLabel {
    industryId: string;
    jobId: string;
    names: Partial<Record<string, string>>;
}

export function AccountDetails() {
    const { t, language } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const [localizedRoleLabel, setLocalizedRoleLabel] = useState<LocalizedRoleLabel | null>(null);
    const profile = user ? readProfilePrefs(user) : null;
    const industryId = profile?.industryId ?? "";
    const industry = profile?.industry ?? "";
    const jobId = profile?.jobId ?? "";
    const role = profile?.role ?? "";

    useEffect(() => {
        if (language.toLowerCase().startsWith("en") || !industryId || !jobId) {
            return;
        }

        let current = true;
        getIndustryJobs(industryId)
            .then((jobs) => {
                if (current) {
                    const names = jobs.find((job) => job.id === jobId)?.localized_names;
                    if (names) {
                        setLocalizedRoleLabel({ industryId, jobId, names });
                    }
                }
            })
            .catch((error: unknown) => {
                if (current) {
                    console.error("Failed to load the localized role name", error);
                }
            });

        return () => {
            current = false;
        };
    }, [industryId, jobId, language]);

    if (!user || !profile) {
        return null;
    }

    const industryName = industry
        ? describeCatalogName("industry", industryId, industry, t, language)
        : t("app.account.notSet");
    const localizedNames =
        localizedRoleLabel?.industryId === industryId && localizedRoleLabel.jobId === jobId
            ? localizedRoleLabel.names
            : null;
    const roleName = role
        ? describeCatalogName("role", jobId, role, t, language, localizedNames ?? undefined)
        : t("app.account.notSet");

    return (
        <section>
            <p>{t("app.account.name")} {user.name}</p>
            <p>{t("app.account.email")} {user.email}</p>
            <p>{t("app.account.industry")} {industryName}</p>
            <p>{t("app.account.role")} {roleName}</p>
        </section>
    );
}