"use client";

import Link from "next/link";

import { FOOTER_GROUPS } from "@/constants/footer-groups";
import { GITHUB_URL, SITE_START_YEAR } from "@/constants/site";
import { useTranslation } from "@/hooks/use-translation";

export function SiteFooter() {
    const { t } = useTranslation();
    return (
        <footer>
            {FOOTER_GROUPS.map((group) => (
                <nav key={group.title}>
                    <h2>{t(group.title)}</h2>
                    <ul>
                        {group.items.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href}>{t(item.key)}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            ))}
            <p>
                {t("app.footer.openSource")}{" "}
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                    GitHub
                </a>
            </p>
            <p>{t("app.footer.copyright", { year: SITE_START_YEAR })}</p>
        </footer>
    );
}
