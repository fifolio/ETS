"use client";

import { useTranslation } from "@/hooks/use-translation";
import { useCvStore } from "@/stores/cv/cv-store";

export function CvStatus() {
    const { t } = useTranslation();
    const info = useCvStore((state) => state.info);

    if (!info) {
        return <p>{t("app.cv.none")}</p>;
    }
    return (
        <p>
            {t("app.cv.current")} {info.file_name ?? t("app.cv.defaultFileName")} (
            {t("app.cv.charactersOfText", { count: info.characters })})
        </p>
    );
}