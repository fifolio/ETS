"use client";

import { useRouter } from "next/navigation";

import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useTranslation } from "@/hooks/use-translation";
import { saveAccountLanguage } from "@/services/language/save-account-language";
import { useAuthStore } from "@/stores/auth/auth-store";

export function SignUpForm() {
    const router = useRouter();
    const { language, t } = useTranslation();
    const signUp = useAuthStore((state) => state.signUp);

    const { busy, error, handleSubmit } = useFormSubmit(async (data) => {
        await signUp({
            name: String(data.get("name")),
            email: String(data.get("email")),
            password: String(data.get("password")),
        });
        await saveAccountLanguage(language);
        router.push("/setup");
    });

    return (
        <form onSubmit={handleSubmit}>
            <p>
                <LanguageSwitcher />
            </p>
            <label>
                {t("auth.field.name")} <input name="name" required autoComplete="name" />
            </label>
            <br />
            <label>
                {t("auth.field.email")} <input name="email" type="email" required autoComplete="email" />
            </label>
            <br />
            <label>
                {t("auth.field.password")}{" "}
                <input name="password" type="password" required minLength={8} autoComplete="new-password" />
            </label>
            <br />
            <button type="submit" disabled={busy}>
                {t("auth.signUp.submit")}
            </button>
            {error && <p role="alert">{error}</p>}
        </form>
    );
}