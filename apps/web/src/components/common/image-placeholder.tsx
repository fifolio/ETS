"use client";

import { useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import type { ImagePlaceholderProps } from "@/types/images";

/**
 * Shows the image at `src`. Until the file exists in /public, it shows the path to put it at. This is useful for placeholder images that are not yet available in the repo.
 */
export function ImagePlaceholder({ src, alt, width, height }: ImagePlaceholderProps) {
    const { t } = useTranslation();
    const [missing, setMissing] = useState(false);

    if (missing) {
        return <span data-image-placeholder={src}>[public{src}]</span>;
    }
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={t(alt)} width={width} height={height} onError={() => setMissing(true)} />;
}
