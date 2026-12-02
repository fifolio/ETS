"use client";

import { ProfileForm } from "@/components/profile/profile-form";
import { useTranslation } from "@/hooks/use-translation";
import { useOnboardingStore } from "@/stores/onboarding/onboarding-store";

import { MissingFields } from "./missing-fields";

export function ProfileStep() {
    const { t } = useTranslation();
    const missing = useOnboardingStore((state) => state.status?.missing_profile_fields ?? []);

    return (
        <div>
            <h2>{t("onboarding.profile.title")}</h2>
            <ProfileForm />
            <MissingFields fields={missing} />
        </div>
    );
}