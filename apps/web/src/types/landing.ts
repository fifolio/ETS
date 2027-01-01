import type { ReactNode } from "react";

import type { MessageKey } from "@/types/i18n";

export interface LandingSectionProps {
    id: string;
    titleKey: MessageKey;
    children?: ReactNode;
}

export interface LandingAnchorProps {
    id: string;
    children: ReactNode;
}

export interface PlaceholderPageProps {
    titleKey: MessageKey;
}
