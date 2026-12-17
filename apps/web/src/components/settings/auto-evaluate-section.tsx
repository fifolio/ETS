"use client";

import { useAutoEvaluate } from "@/hooks/use-auto-evaluate";
import { useTranslation } from "@/hooks/use-translation";

export function AutoEvaluateSection() {
    const { t } = useTranslation();
    const { enabled, busy, status, change } = useAutoEvaluate();

    return (
        <fieldset disabled={busy}>
            <legend>{t("app.settings.autoEvaluate.title")}</legend>
            <p>{t("app.settings.autoEvaluate.description")}</p>
            <label>
                <input
                    type="radio"
                    name="evaluationMode"
                    checked={!enabled}
                    onChange={() => void change(false)}
                />{" "}
                <strong>{t("app.settings.autoEvaluate.manual.title")}</strong>
                <br />
                {t("app.settings.autoEvaluate.manual.description")}
            </label>
            <br />
            <label>
                <input
                    type="radio"
                    name="evaluationMode"
                    checked={enabled}
                    onChange={() => void change(true)}
                />{" "}
                <strong>{t("app.settings.autoEvaluate.auto.title")}</strong>
                <br />
                {t("app.settings.autoEvaluate.auto.description")}
            </label>
            <p>{t("app.settings.autoEvaluate.note")}</p>
            {status === "saved" && <p>{t("app.settings.saved")}</p>}
            {status === "failed" && <p role="alert">{t("app.settings.saveFailed")}</p>}
        </fieldset>
    );
}