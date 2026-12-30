"use client";

import { useState } from "react";

import { useTranslation } from "@/hooks/use-translation";

const SHOWN_FOR_MS = 1500;

interface CopyButtonProps {
    text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), SHOWN_FOR_MS);
        } catch {
            // The browser refused the clipboard; the text stays visible to copy by hand.
        }
    }

    return (
        <button type="button" onClick={copy}>
            {copied ? t("app.dashboard.searchGuide.copied") : t("app.dashboard.searchGuide.copy")}
        </button>
    );
}
