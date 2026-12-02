"use client";

import { useLoadCv } from "@/hooks/use-load-cv";
import { useTranslation } from "@/hooks/use-translation";
import { useCvStore } from "@/stores/cv/cv-store";

import { CvStatus } from "./cv-status";
import { CvUploadForm } from "./cv-upload-form";
import { DeleteCvButton } from "./delete-cv-button";
import { LocalizedText } from "@/components/i18n/localized-text";

export function CvSection() {
    const { t } = useTranslation();
    const info = useCvStore((state) => state.info);
    const { loaded, error } = useLoadCv();

    return (
        <section>
            <h2>{t("app.cv.title")}</h2>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!loaded && !error && <p>{t("common.loading")}</p>}
            {loaded && (
                <>
                    <CvStatus />
                    <CvUploadForm hasCv={info !== null} />
                    {info && <DeleteCvButton />}
                </>
            )}
        </section>
    );
}