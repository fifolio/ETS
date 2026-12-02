"use client";

import { useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { useCvStore } from "@/stores/cv/cv-store";

export function DeleteCvButton() {
    const { t } = useTranslation();
    const remove = useCvStore((state) => state.remove);
    const [error, setError] = useState("");

    async function handleClick() {
        if (!window.confirm(t("app.cv.delete.confirm"))) {
            return;
        }
        setError("");
        try {
            await remove();
        } catch (err) {
            setError(err instanceof Error ? err.message : "app.cv.delete.failed");
        }
    }

    return (
        <>
            <button type="button" onClick={handleClick}>
                {t("app.cv.delete.button")}
            </button>
            {error && <p role="alert">{error}</p>}
        </>
    );
}