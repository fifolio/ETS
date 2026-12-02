import type { MessageKey } from "@/types/i18n";
import type { OnboardingStepName } from "@/types/onboarding/onboarding";

export const ONBOARDING_STEP_LABELS: Record<OnboardingStepName, MessageKey> = {
    verify: "onboarding.steps.verify",
    cv: "onboarding.steps.cv",
    profile: "onboarding.steps.profile",
    extension: "onboarding.steps.extension",
};

// Pages a logged-in user can open before the setup is finished.
export const PAGES_OPEN_DURING_SETUP = ["/setup", "/verify"];