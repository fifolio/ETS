"use client";

import { useTranslation } from "@/hooks/use-translation";
import type { LandingSectionProps } from "@/types/landing";

export function LandingSection({ id, titleKey, children }: LandingSectionProps) {
    const { t } = useTranslation();
    return (
        <section id={id}>
            <h2>{t(titleKey)}</h2>
            {children}
        </section>
    );
}
