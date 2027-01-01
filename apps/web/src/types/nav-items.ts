import type { MessageKey } from "@/types/i18n";

export interface NavItem {
    key: MessageKey;
    href: string;
}

export interface NavLinksProps {
    items: NavItem[];
}

export interface FooterGroup {
    title: MessageKey;
    items: NavItem[];
}
