"use client";

import { useTranslation } from "@/hooks/use-translation";
import type { PlaceholderPageProps } from "@/types/landing";

/** A page whose content comes later. The route and the links to it already work. */
export function PlaceholderPage({ titleKey }: PlaceholderPageProps) {
    const { t } = useTranslation();
    return (
        <main>
            <h1>{t(titleKey)}</h1>
            <p>{t("app.placeholder.soon")}</p>
        </main>
    );
}
