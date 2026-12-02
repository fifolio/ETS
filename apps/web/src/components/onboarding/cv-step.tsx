import { CvUploadForm } from "@/components/cv/cv-upload-form";
import { useTranslation } from "@/hooks/use-translation";

export function CvStep() {
    const { t } = useTranslation();
    return (
        <div>
            <h2>{t("onboarding.cv.title")}</h2>
            <p>{t("onboarding.cv.instructions")}</p>
            <CvUploadForm hasCv={false} />
        </div>
    );
}