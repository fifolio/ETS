"use client";

import type { TestimonialListProps } from "@/types/feedback";
import { useTranslation } from "@/hooks/use-translation";

import { TestimonialCard } from "./testimonial-card";

export function TestimonialList({ testimonials }: TestimonialListProps) {
    const { t } = useTranslation();
    if (testimonials.length === 0) {
        return null;
    }
    return (
        <section>
            <h2>{t("app.home.testimonialsTitle")}</h2>
            {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
        </section>
    );
}