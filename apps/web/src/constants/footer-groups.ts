import type { FooterGroup } from "@/types/nav-items";

import { ABOUT_ITEM, DOWNLOAD_ITEM, HELP_ITEM, HOW_IT_WORKS_ITEM, PRICING_ITEM } from "./nav-items";

export const FOOTER_GROUPS: FooterGroup[] = [
    { title: "app.footer.product", items: [HOW_IT_WORKS_ITEM, DOWNLOAD_ITEM, PRICING_ITEM] },
    {
        title: "app.footer.company",
        items: [
            ABOUT_ITEM,
            HELP_ITEM,
            { key: "app.footer.developers", href: "/dev" },
            { key: "app.footer.competitors", href: "/competitors" },
        ],
    },
    {
        title: "app.footer.legal",
        items: [
            { key: "app.footer.privacy", href: "/privacy" },
            { key: "app.footer.terms", href: "/terms" },
        ],
    },
];
