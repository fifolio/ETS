"use client";

import { useFormSubmit } from "@/hooks/use-form-submit";
import { useRedirectIfLoggedIn } from "@/hooks/use-redirect-if-logged-in";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";

export function LoginForm() {
    const { t } = useTranslation();
    const logIn = useAuthStore((state) => state.logIn);
    useRedirectIfLoggedIn();

    const { busy, error, handleSubmit } = useFormSubmit(async (data) => {
        await logIn({ email: String(data.get("email")), password: String(data.get("password")) });
    });

    return (
        <form onSubmit={handleSubmit}>
            <label>
                {t("auth.field.email")} <input name="email" type="email" required autoComplete="email" />
            </label>
            <br />
            <label>
                {t("auth.field.password")}{" "}
                <input name="password" type="password" required autoComplete="current-password" />
            </label>
            <br />
            <button type="submit" disabled={busy}>
                {t("auth.login.submit")}
            </button>
            {error && <p role="alert">{error}</p>}
        </form>
    );
}