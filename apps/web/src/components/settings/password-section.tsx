import { ChangePasswordForm } from "./change-password-form";
import { useTranslation } from "@/hooks/use-translation";

export function PasswordSection() {
    const { t } = useTranslation();
    return (
        <section>
            <h2>{t("app.settings.password.title")}</h2>
            <ChangePasswordForm />
        </section>
    );
}