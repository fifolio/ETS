import { LocalizedText } from "@/components/i18n/localized-text";
import { useTranslation } from "@/hooks/use-translation";
import type { AnalyticsKpiCardProps } from "@/types/analytics";

export function AnalyticsKpiCard({ kpi }: AnalyticsKpiCardProps) {
    const { t } = useTranslation();
    const value = typeof kpi.value === "string" ? kpi.value : <LocalizedText message={kpi.value} />;
    return (
        <div>
            <p>{t(kpi.label)}</p>
            <p>
                <strong style={kpi.color ? { color: kpi.color } : undefined}>
                    {kpi.prefix}
                    {value}
                </strong>
            </p>
            <p><small>{t(kpi.hint)}</small></p>
        </div>
    );
}
