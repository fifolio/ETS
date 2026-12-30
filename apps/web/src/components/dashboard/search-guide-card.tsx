"use client";

import { LocalizedText } from "@/components/i18n/localized-text";
import { useSearchGuide } from "@/hooks/use-search-guide";
import { useTranslation } from "@/hooks/use-translation";

import { SearchGuideBody } from "./search-guide-body";
import { SearchGuideHowTo } from "./search-guide-how-to";
import { SearchGuideUpdate } from "./search-guide-update";

export function SearchGuideCard() {
    const { t } = useTranslation();
    const { data, error, updating, updateError, outOfCredits, update } = useSearchGuide();
    const showGuide = data?.guide && (data.status === "ready" || data.status === "stale");

    return (
        <section>
            <h2>{t("app.dashboard.searchGuide.title")}</h2>
            <p>{t("app.dashboard.searchGuide.intro")}</p>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!error && !data && <p>{t("common.loading")}</p>}
            {data?.status === "needs_cv" && <p>{t("app.dashboard.searchGuide.needsCv")}</p>}
            {data?.status === "needs_profile" && <p>{t("app.dashboard.searchGuide.needsProfile")}</p>}
            {showGuide && data.guide && <SearchGuideBody guide={data.guide} />}
            {data?.status === "stale" && (
                <SearchGuideUpdate
                    cost={data.update_cost}
                    updating={updating}
                    outOfCredits={outOfCredits}
                    error={updateError}
                    onUpdate={update}
                />
            )}
            {showGuide && <SearchGuideHowTo />}
        </section>
    );
}
