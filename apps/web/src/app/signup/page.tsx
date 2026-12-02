"use client";

import Link from "next/link";

import { SignUpForm } from "@/components/auth/sign-up-form";
import { useTranslation } from "@/hooks/use-translation";

export default function SignUpPage() {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t("app.navigation.signUp")}</h1>
      <p>{t("app.auth.signUpInstructions")}</p>
      <SignUpForm />
      <p>
        {t("app.auth.alreadyAccount")} <Link href="/login">{t("app.navigation.login")}</Link>
      </p>
    </main>
  );
}