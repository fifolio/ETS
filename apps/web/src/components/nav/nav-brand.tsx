"use client";

import Link from "next/link";

import { ImagePlaceholder } from "@/components/common/image-placeholder";
import { useTranslation } from "@/hooks/use-translation";
import { useAuthStore } from "@/stores/auth/auth-store";

export function NavBrand() {
    const { t } = useTranslation();
    const user = useAuthStore((state) => state.user);
    return (
        <Link href={user ? "/dash" : "/"}>
            <ImagePlaceholder src="/images/brand/logo.svg" alt="app.brand.logoAlt" width={32} height={32} />{" "}
            <span>{t("app.brand.slug")}</span>
        </Link>
    );
}
