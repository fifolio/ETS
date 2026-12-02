"use client";

import { useState } from "react";

import { useFormSubmit } from "@/hooks/use-form-submit";
import { useTranslation } from "@/hooks/use-translation";
import { validateResetPassword } from "@/lib/account/validate-new-password";
import { changePassword } from "@/services/auth/change-password";
import { reportAccountEvent } from "@/services/notifications/report-account-event";
import { LocalizedText } from "@/components/i18n/localized-text";

export function ChangePasswordForm() {
    const { t } = useTranslation();
    const [version, setVersion] = useState(0);
    const [done, setDone] = useState(false);

    const { busy, error, handleSubmit } = useFormSubmit(async (data) => {
        setDone(false);
        const oldPassword = String(data.get("oldPassword") ?? "");
        const newPassword = String(data.get("newPassword") ?? "");
        const confirmation = String(data.get("confirmPassword") ?? "");

        const problem = validateResetPassword(newPassword, confirmation);
        if (problem) {
            throw new Error(t(problem.key, problem.params));
        }
        await changePassword(oldPassword, newPassword);
        await reportAccountEvent("password_changed");
        setVersion((value) => value + 1); // a new key empties the form
        setDone(true);
    });

    return (
        <form key={version} onSubmit={handleSubmit}>
            <label>
                {t("app.settings.password.current")}{" "}
                <input name="oldPassword" type="password" required autoComplete="current-password" />
            </label>
            <br />
            <label>
                {t("app.settings.password.new")}{" "}
                <input name="newPassword" type="password" required minLength={8} autoComplete="new-password" />
            </label>
            <br />
            <label>
                {t("app.settings.password.repeat")}{" "}
                <input name="confirmPassword" type="password" required autoComplete="new-password" />
            </label>
            <br />
            <button type="submit" disabled={busy}>
                {t("app.settings.password.change")}
            </button>
            {done && <p>{t("app.settings.password.changed")}</p>}
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </form>
    );
}