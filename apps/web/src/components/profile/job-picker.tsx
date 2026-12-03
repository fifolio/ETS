import { useTranslation } from "@/hooks/use-translation";
import { describeCatalogName } from "@/lib/catalog/describe-catalog-name";
import type { JobPickerProps } from "@/types/catalog";

export function JobPicker({
    industries,
    jobs,
    industryId,
    jobId,
    onIndustryChange,
    onJobChange,
}: JobPickerProps) {
    const { t, language } = useTranslation();
    return (
        <>
            <label>
                {t("profile.field.industry")}{" "}
                <select
                    value={industryId}
                    onChange={(event) => onIndustryChange(event.target.value)}
                    required
                >
                    <option value="">{t("profile.choose")}</option>
                    {industries.map((industry) => (
                        <option key={industry.id} value={industry.id}>
                            {describeCatalogName("industry", industry.id, industry.name, t, language)}
                        </option>
                    ))}
                </select>
            </label>
            <br />
            <label>
                {t("profile.field.role")}{" "}
                <select
                    value={jobId}
                    onChange={(event) => onJobChange(event.target.value)}
                    required
                    disabled={!industryId}
                >
                    <option value="">
                        {industryId ? t("profile.choose") : t("profile.chooseIndustryFirst")}
                    </option>
                    {jobs.map((job) => (
                        <option key={job.id} value={job.id}>
                            {describeCatalogName(
                                "role",
                                job.id,
                                job.name,
                                t,
                                language,
                                job.localized_names,
                            )}
                        </option>
                    ))}
                </select>
            </label>
        </>
    );
}