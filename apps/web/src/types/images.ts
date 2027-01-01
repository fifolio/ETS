import type { MessageKey } from "@/types/i18n";

export interface ImagePlaceholderProps {
    /** Path under /public, like /images/brand/logo.svg */
    src: string;
    alt: MessageKey;
    width?: number;
    height?: number;
}
