"use client";

import Link from "next/link";

import { useTranslation } from "@/hooks/use-translation";
import type { LoggedInLinksProps } from "@/types/nav";

import { LogOutButton } from "./log-out-button";

export function LoggedInLinks({ name }: LoggedInLinksProps) {
    const { t } = useTranslation();
    return (
        <>
            <Link href="/">{t("app.navigation.dashboard")}</Link> |{" "}
            <Link href="/history">{t("app.navigation.jobsHistory")}</Link> |{" "}
            <Link href="/settings">{t("app.navigation.settings")}</Link> |{" "}
            <Link href="/help">{t("app.navigation.help")}</Link> | {name}{" "} |
            <LogOutButton />
        </>
    );
}