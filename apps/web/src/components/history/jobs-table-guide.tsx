import { useTranslation } from "@/hooks/use-translation";
import { JOBS_GUIDE } from "@/constants/jobs-history-guide";

export function JobsTableGuide() {
    const { t } = useTranslation();
    return (
        <details>
            <summary>{t("app.history.guide.title")}</summary>
            <dl>
                {JOBS_GUIDE.map((entry) => (
                    <div key={entry.term}>
                        <dt>{t(entry.term)}</dt>
                        <dd>{t(entry.meaning)}</dd>
                    </div>
                ))}
            </dl>
        </details>
    );
}
