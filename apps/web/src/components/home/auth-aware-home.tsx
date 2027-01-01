"use client";

import type { ReactNode } from "react";

import { AccountDetails } from "@/components/dashboard/account-details";
import { AnalyticsSection } from "@/components/dashboard/analytics-section";
import { CreditsCard } from "@/components/dashboard/credits-card";
import { SearchGuideCard } from "@/components/dashboard/search-guide-card";
import { CvSection } from "@/components/cv/cv-section";
import { ProfileForm } from "@/components/profile/profile-form";
import { useAuthStore } from "@/stores/auth/auth-store";
import { useTranslation } from "@/hooks/use-translation";

interface AuthAwareHomeProps {
    publicContent: ReactNode;
}

export function AuthAwareHome({ publicContent }: AuthAwareHomeProps) {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const loading = useAuthStore((state) => state.loading);

    if (loading || !user) {
        return <>{publicContent}</>;
    }

    return (
        <main>
            <h1>{t("dashboard.title")}</h1>
            <CreditsCard />
            <hr />
            <AnalyticsSection />
            <hr />
            <SearchGuideCard />
            <hr />
            <AccountDetails />
            <hr />
            <ProfileForm />
            <hr />
            <CvSection />
            <hr />
        </main>
    );
}
