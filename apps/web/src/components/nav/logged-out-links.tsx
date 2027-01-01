"use client";

import Link from "next/link";

import { PUBLIC_NAV_ITEMS } from "@/constants/nav-items";
import { useTranslation } from "@/hooks/use-translation";

import { NavLinks } from "./nav-links";

export function LoggedOutLinks() {
    const { t } = useTranslation();
    return (
        <>
            <NavLinks items={PUBLIC_NAV_ITEMS} /> | <Link href="/signup">{t("app.navigation.signUp")}</Link> |{" "}
            <Link href="/login">{t("app.navigation.login")}</Link>
        </>
    );
}
