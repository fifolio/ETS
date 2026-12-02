import { PROFILE_FIELD_LABELS } from "@/constants/profile-field-labels";
import { useTranslation } from "@/hooks/use-translation";
import type { MissingFieldsProps } from "@/types/onboarding/onboarding";

export function MissingFields({ fields }: MissingFieldsProps) {
    const { t } = useTranslation();
    if (fields.length === 0) {
        return null;
    }
    const labels = [...new Set(fields.map((field) => {
        const key = PROFILE_FIELD_LABELS[field];
        return key ? t(key) : field;
    }))];
    return (
        <p role="alert">
            {t("onboarding.profile.missingFields", { fields: labels.join(", ") })}
        </p>
    );
}