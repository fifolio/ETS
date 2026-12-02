"use client";

import Link from "next/link";

import { useTranslation } from "@/hooks/use-translation";

export function LoggedOutLinks() {
    const { t } = useTranslation();
    return (
        <>
            <Link href="/">ETS</Link> | <Link href="/login">{t("app.navigation.login")}</Link> |{" "}
            <Link href="/signup">{t("app.navigation.signUp")}</Link> |{" "}
            <Link href="/help">{t("app.navigation.help")}</Link>
        </>
    );
}