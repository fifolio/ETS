import { useTranslation } from "@/hooks/use-translation";
import { formatDateTime } from "@/lib/format/format-date-time";
import { describeAction, describeVerdict } from "@/lib/jobs-history/describe-verdict";
import type { JobsTableProps } from "@/types/jobs-history";

export function JobsTable({ entries, onView }: JobsTableProps) {
    const { t } = useTranslation();
    return (
        <table>
            <thead>
                <tr>
                    <th>{t("app.history.col.date")}</th>
                    <th>{t("app.history.col.job")}</th>
                    <th>{t("app.history.col.board")}</th>
                    <th>{t("app.history.col.verdict")}</th>
                    <th>{t("app.history.col.score")}</th>
                    <th>{t("app.history.col.status")}</th>
                    <th />
                </tr>
            </thead>
            <tbody>
                {entries.map((entry) => (
                    <tr key={entry.id}>
                        <td>{formatDateTime(entry.created_at) ?? ""}</td>
                        <td>{entry.job_title || t("app.history.untitled")}</td>
                        <td>{entry.board ?? ""}</td>
                        <td>{t(describeVerdict(entry.verdict))}</td>
                        <td>{Math.round(entry.score)}</td>
                        <td>{t(describeAction(entry.action))}</td>
                        <td>
                            <button type="button" onClick={() => onView(entry.id)}>
                                {t("app.history.view")}
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
