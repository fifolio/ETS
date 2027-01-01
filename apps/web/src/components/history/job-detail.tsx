import { LocalizedText } from "@/components/i18n/localized-text";
import { useJobDetail } from "@/hooks/use-job-detail";
import { useTranslation } from "@/hooks/use-translation";
import { formatDateTime } from "@/lib/format/format-date-time";
import { describeAction, describeVerdict } from "@/lib/jobs-history/describe-verdict";
import { safeJobUrl } from "@/lib/jobs-history/safe-job-url";
import type { JobDetailProps } from "@/types/jobs-history";

import { JobActionButtons } from "./job-action-buttons";
import { JobSkillList } from "./job-skill-list";

export function JobDetail({ id, onBack, onMarked }: JobDetailProps) {
    const { t } = useTranslation();
    const { detail, error, saving, mark } = useJobDetail(id, onMarked);
    const link = detail ? safeJobUrl(detail.job_url) : null;
    const result = detail?.result;

    return (
        <section>
            <p>
                <button type="button" onClick={onBack}>
                    {t("app.history.back")}
                </button>
            </p>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!detail && !error && <p>{t("common.loading")}</p>}
            {detail && (
                <>
                    <h2>{detail.job_title || t("app.history.untitled")}</h2>
                    <p>
                        {detail.board ?? ""} · {formatDateTime(detail.created_at) ?? ""}
                    </p>
                    <p>
                        {t("app.history.col.verdict")}: {t(describeVerdict(detail.verdict))} ·{" "}
                        {t("app.history.col.score")}: {Math.round(detail.score)} ·{" "}
                        {t("app.history.col.status")}: {t(describeAction(detail.action))}
                    </p>
                    {link && (
                        <p>
                            <a href={link} target="_blank" rel="noopener noreferrer">
                                {t("app.history.openJob")}
                            </a>
                        </p>
                    )}
                    <JobActionButtons action={detail.action} saving={saving} onMark={mark} />
                    <h3>{t("app.history.reasoning")}</h3>
                    <p>{result?.summary ?? detail.summary ?? t("app.history.noDetail")}</p>
                    {result && (
                        <>
                            <JobSkillList title="app.history.matching" items={result.matching_skills} />
                            <JobSkillList title="app.history.missing" items={result.missing_skills} />
                            <JobSkillList title="app.history.redFlags" items={result.red_flags} />
                        </>
                    )}
                </>
            )}
        </section>
    );
}
