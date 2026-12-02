"use client";

import Link from "next/link";

import { useTranslation } from "@/hooks/use-translation";
import type { LoggedInLinksProps } from "@/types/nav";

import { LogOutButton } from "./log-out-button";

export function SettingUpLinks({ name }: LoggedInLinksProps) {
    const { t } = useTranslation();
    return (
        <>
            ETS | <Link href="/help">{t("app.navigation.help")}</Link> | {name} <LogOutButton />
        </>
    );
}