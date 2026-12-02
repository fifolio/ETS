"use client";

import { useCvUpload } from "@/hooks/use-cv-upload";
import { useTranslation } from "@/hooks/use-translation";
import type { CvUploadFormProps } from "@/types/cv/cv";

import { ProblemList } from "./problem-list";

export function CvUploadForm({ hasCv }: CvUploadFormProps) {
    const { t } = useTranslation();
    const { busy, problems, handleSubmit } = useCvUpload();

    return (
        <form onSubmit={handleSubmit}>
            <label>
                {hasCv ? t("cv.upload.replaceLabel") : t("cv.upload.label")}{" "}
                {t("cv.upload.fileLimit")}{" "}
                <input name="file" type="file" accept="application/pdf" required />
            </label>{" "}
            <button type="submit" disabled={busy}>
                {hasCv ? t("cv.upload.replace") : t("cv.upload.submit")}
            </button>
            <ProblemList problems={problems} />
        </form>
    );
}