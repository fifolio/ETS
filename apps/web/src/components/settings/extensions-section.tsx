"use client";

import { useState } from "react";

import { useLoadExtensions } from "@/hooks/use-load-extensions";
import { useTranslation } from "@/hooks/use-translation";
import { useExtensionsStore } from "@/stores/extension/extensions-store";

import { LocalizedText } from "../i18n/localized-text";
import { ExtensionsTable } from "./extensions-table";

import { AutoEvaluateSection } from "./auto-evaluate-section";

export function ExtensionsSection() {
    const { t } = useTranslation();
    const items = useExtensionsStore((state) => state.items);
    const remove = useExtensionsStore((state) => state.remove);
    const { loaded, error } = useLoadExtensions();
    const [actionError, setActionError] = useState("");

    async function handleRemove(id: string) {
        const message =
            items.length === 1
                ? t("app.settings.extensions.removeLastConfirm")
                : t("app.settings.extensions.removeConfirm");
        if (!window.confirm(message)) {
            return;
        }
        setActionError("");
        try {
            await remove(id);
        } catch (err) {
            setActionError(err instanceof Error ? err.message : "app.settings.extensions.removeFailed");
        }
    }

    return (
        <section>
            <h2>{t("app.settings.extensions.title")}</h2>
            <AutoEvaluateSection />
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!loaded && !error && <p>{t("common.loading")}</p>}
            {loaded && !error && items.length === 0 && <p>{t("app.settings.extensions.empty")}</p>}
            {items.length > 0 && <ExtensionsTable extensions={items} onRemove={handleRemove} />}
            {actionError && <p role="alert"><LocalizedText message={actionError} /></p>}
        </section>
    );
}