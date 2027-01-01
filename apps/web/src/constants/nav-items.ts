import { sectionHref } from "@/lib/nav/section-href";
import type { NavItem } from "@/types/nav-items";

import { SECTION_IDS } from "./landing-sections";

export const HOW_IT_WORKS_ITEM: NavItem = { key: "app.navigation.howItWorks", href: sectionHref(SECTION_IDS.howItWorks) };
export const PRICING_ITEM: NavItem = { key: "app.navigation.pricing", href: sectionHref(SECTION_IDS.pricing) };
export const DOWNLOAD_ITEM: NavItem = { key: "app.navigation.download", href: "/download" };
export const HELP_ITEM: NavItem = { key: "app.navigation.help", href: "/help" };
export const ABOUT_ITEM: NavItem = { key: "app.navigation.about", href: "/about" };

/** Visitors: two inner sections and three pages. Sign up and log in are added next to them. */
export const PUBLIC_NAV_ITEMS: NavItem[] = [HOW_IT_WORKS_ITEM, DOWNLOAD_ITEM, PRICING_ITEM, HELP_ITEM, ABOUT_ITEM];

/** Signed-in users, once their setup is complete. */
export const LOGGED_IN_NAV_ITEMS: NavItem[] = [
    { key: "app.navigation.dashboard", href: "/dash" },
    { key: "app.navigation.jobsHistory", href: "/history" },
    DOWNLOAD_ITEM,
    { key: "app.navigation.settings", href: "/settings" },
    HELP_ITEM,
];
