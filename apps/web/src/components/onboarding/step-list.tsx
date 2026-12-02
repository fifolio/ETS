import { ONBOARDING_STEP_LABELS } from "@/constants/onboarding";
import { useTranslation } from "@/hooks/use-translation";
import type { OnboardingStepName, StepListProps } from "@/types/onboarding/onboarding";

export function StepList({ status }: StepListProps) {
    const { t } = useTranslation();
    const names = Object.keys(status.steps) as OnboardingStepName[];

    return (
        <ol>
            {names.map((name) => (
                <li key={name}>
                    {status.steps[name] ? "[x]" : "[ ]"} {t(ONBOARDING_STEP_LABELS[name])}
                    {status.next_step === name ? ` ${t("onboarding.steps.current")}` : ""}
                </li>
            ))}
        </ol>
    );
}