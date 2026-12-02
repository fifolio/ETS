import { useTranslation } from "@/hooks/use-translation";
import type { JobPickerProps } from "@/types/catalog";

export function JobPicker({
    industries,
    jobs,
    industryId,
    jobId,
    onIndustryChange,
    onJobChange,
}: JobPickerProps) {
    const { t } = useTranslation();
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
                            {industry.name}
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
                            {job.name}
                        </option>
                    ))}
                </select>
            </label>
        </>
    );
}