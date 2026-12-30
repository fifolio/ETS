"use client";

import { useTranslation } from "@/hooks/use-translation";
import {
    EMPLOYMENT_TYPE_LABELS,
    EXPERIENCE_LEVEL_LABELS,
    WORK_ARRANGEMENT_LABELS,
} from "@/constants/search-guide";
import { translateCodes } from "@/lib/search-guide/translate-codes";
import type { SearchGuideContent } from "@/types/search-guide";

import { CopyButton } from "./copy-button";
import { GuideRow } from "./guide-row";

interface SearchGuideBodyProps {
    guide: SearchGuideContent;
}

export function SearchGuideBody({ guide }: SearchGuideBodyProps) {
    const { t } = useTranslation();
    return (
        <>
            <p>{t("app.dashboard.searchGuide.keywordLanguage", { language: guide.keyword_language })}</p>
            <p>{t("app.dashboard.searchGuide.mainTitle")}</p>
            <p>
                <strong>{guide.main_title}</strong> <CopyButton text={guide.main_title} />
            </p>
            {guide.alternative_titles.length > 0 && (
                <>
                    <p>{t("app.dashboard.searchGuide.alternativeTitles")}</p>
                    <ul>
                        {guide.alternative_titles.map((title) => (
                            <li key={title}>
                                {title} <CopyButton text={title} />
                            </li>
                        ))}
                    </ul>
                </>
            )}
            <GuideRow
                label={t("app.dashboard.searchGuide.workArrangements")}
                items={translateCodes(t, WORK_ARRANGEMENT_LABELS, guide.work_arrangements)}
            />
            <GuideRow
                label={t("app.dashboard.searchGuide.experienceLevels")}
                items={translateCodes(t, EXPERIENCE_LEVEL_LABELS, guide.experience_levels)}
            />
            <GuideRow
                label={t("app.dashboard.searchGuide.employmentTypes")}
                items={translateCodes(t, EMPLOYMENT_TYPE_LABELS, guide.employment_types)}
            />
            <GuideRow label={t("app.dashboard.searchGuide.locations")} items={guide.locations} />
            <GuideRow label={t("app.dashboard.searchGuide.extraKeywords")} items={guide.extra_keywords} />
            {guide.tips.length > 0 && (
                <>
                    <p>{t("app.dashboard.searchGuide.tips")}</p>
                    <ul>
                        {guide.tips.map((tip) => (
                            <li key={tip}>{tip}</li>
                        ))}
                    </ul>
                </>
            )}
        </>
    );
}
