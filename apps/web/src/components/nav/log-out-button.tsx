"use client";

import { useRouter } from "next/navigation";

import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";

export function LogOutButton() {
    const router = useRouter();
    const { t } = useTranslation();
    const logOut = useAuthStore((state) => state.logOut);

    async function handleClick() {
        await logOut();
        router.push("/login");
    }

    return (
        <button type="button" onClick={handleClick}>
            {t("app.navigation.logOut")}
        </button>
    );
}