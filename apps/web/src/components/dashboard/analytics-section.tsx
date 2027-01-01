"use client";

import { LocalizedText } from "@/components/i18n/localized-text";
import { FilterSelect } from "@/components/settings/filter-select";
import { useAnalytics } from "@/hooks/use-analytics";
import { useTranslation } from "@/hooks/use-translation";
import { JOB_PERIOD_OPTIONS } from "@/lib/jobs-history/filter-options";
import { buildKpis } from "@/lib/analytics/build-kpis";

import { AnalyticsKpiCard } from "./analytics-kpi-card";

export function AnalyticsSection() {
    const { t } = useTranslation();
    const { data, error, period, setPeriod } = useAnalytics();

    return (
        <section>
            <h2>{t("app.analytics.title")}</h2>
            <p>
                <FilterSelect
                    label="app.analytics.period"
                    value={period}
                    options={JOB_PERIOD_OPTIONS}
                    onChange={setPeriod}
                />
            </p>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!data && !error && <p>{t("common.loading")}</p>}
            {data && data.jobs_analyzed === 0 && <p>{t("app.analytics.empty")}</p>}
            {data && data.jobs_analyzed > 0 && (
                <>
                    {buildKpis(data).map((kpi) => (
                        <AnalyticsKpiCard key={kpi.id} kpi={kpi} />
                    ))}
                    {data.truncated && <p><small>{t("app.analytics.truncated")}</small></p>}
                </>
            )}
        </section>
    );
}
