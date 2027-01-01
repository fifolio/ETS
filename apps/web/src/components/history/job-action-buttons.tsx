import { useTranslation } from "@/hooks/use-translation";
import type { JobActionButtonsProps } from "@/types/jobs-history";

export function JobActionButtons({ action, saving, onMark }: JobActionButtonsProps) {
    const { t } = useTranslation();
    return (
        <p>
            <button type="button" disabled={saving || action === "applied"} onClick={() => onMark("applied")}>
                {t("app.history.markApplied")}
            </button>{" "}
            <button type="button" disabled={saving || action === "skipped"} onClick={() => onMark("skipped")}>
                {t("app.history.markSkipped")}
            </button>{" "}
            {action && (
                <button type="button" disabled={saving} onClick={() => onMark(null)}>
                    {t("app.history.clearMark")}
                </button>
            )}{" "}
            {saving && <span>{t("app.history.saving")}</span>}
        </p>
    );
}
