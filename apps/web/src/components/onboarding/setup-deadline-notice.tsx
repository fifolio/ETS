"use client";

import { useTranslation } from "@/hooks/use-translation";
import { formatLocalDateTime } from "@/lib/i18n/format-local-date-time";
import { getSetupDeadline } from "@/lib/onboarding/get-setup-deadline";
import { useAuthStore } from "@/stores/auth/auth-store";
import { useOnboardingStore } from "@/stores/onboarding/onboarding-store";

export function SetupDeadlineNotice() {
    const { language, t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    const status = useOnboardingStore((state) => state.status);

    if (!user || !status || (status.steps.verify && status.steps.cv)) {
        return null;
    }
    const deadline = getSetupDeadline(user.$createdAt);

    return <p>{t("onboarding.deadline.notice", { date: formatLocalDateTime(deadline, language) })}</p>;
}