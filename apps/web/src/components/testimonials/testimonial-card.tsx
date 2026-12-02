"use client";

import { useTranslation } from "@/hooks/use-translation";
import type { TestimonialCardProps } from "@/types/feedback";
import { formatDuration } from "@/lib/time-saved/format-duration";

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
    const { t } = useTranslation();
    const { quote, display_name, role, hours_saved, evaluations } = testimonial;

    return (
        <figure>
            <blockquote>{quote}</blockquote>
            <figcaption>
                {display_name}
                {role ? `, ${role}` : ""}
            </figcaption>
            {hours_saved > 0 && (
                <p>
                    {t("app.home.savedAcrossEvaluations", {
                        duration: formatDuration(hours_saved * 60, t),
                        count: evaluations,
                    })}
                </p>
            )}
        </figure>
    );
}