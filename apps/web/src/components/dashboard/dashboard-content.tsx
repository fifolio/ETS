"use client";

import { AccountDetails } from "@/components/dashboard/account-details";
import { AnalyticsSection } from "@/components/dashboard/analytics-section";
import { CreditsCard } from "@/components/dashboard/credits-card";
import { SearchGuideCard } from "@/components/dashboard/search-guide-card";
import { CvSection } from "@/components/cv/cv-section";
import { ProfileForm } from "@/components/profile/profile-form";
import { useTranslation } from "@/hooks/use-translation";

export function DashboardContent() {
    const { t } = useTranslation();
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
