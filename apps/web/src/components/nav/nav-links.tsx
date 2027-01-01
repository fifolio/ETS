"use client";

import Link from "next/link";

import { useTranslation } from "@/hooks/use-translation";
import type { NavLinksProps } from "@/types/nav-items";

export function NavLinks({ items }: NavLinksProps) {
    const { t } = useTranslation();
    return (
        <>
            {items.map((item, index) => (
                <span key={item.href}>
                    {index > 0 && " | "}
                    <Link href={item.href}>{t(item.key)}</Link>
                </span>
            ))}
        </>
    );
}
