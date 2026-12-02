"use client";

import Link from "next/link";

import { LoginForm } from "@/components/auth/login-form";
import { useTranslation } from "@/hooks/use-translation";

export default function LoginPage() {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t("auth.login.submit")}</h1>
      <LoginForm />
      <p><a href="/forgot-password">{t("app.auth.forgotPassword")}</a></p>
      <p>
        {t("app.auth.noAccount")} <Link href="/signup">{t("app.navigation.signUp")}</Link>
      </p>
    </main>
  );
}