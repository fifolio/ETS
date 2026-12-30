"use client";

import { useTranslation } from "@/hooks/use-translation";

export function SearchGuideHowTo() {
    const { t } = useTranslation();

    return (
        <div>
            <p>{t("app.dashboard.searchGuide.how.title")}</p>
            <ol>
                <li>{t("app.dashboard.searchGuide.how.step1")}</li>
                <li>{t("app.dashboard.searchGuide.how.step2")}</li>
                <li>{t("app.dashboard.searchGuide.how.step3")}</li>
            </ol>
        </div>
    );
}
