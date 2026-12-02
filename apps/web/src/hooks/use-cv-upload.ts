import { useState } from "react";
import type { SubmitEvent } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { describeUploadError } from "@/lib/cv/describe-upload-error";
import { useCvStore } from "@/stores/cv/cv-store";

export function useCvUpload() {
    const { t } = useTranslation();
    const upload = useCvStore((state) => state.upload);
    const [busy, setBusy] = useState(false);
    const [problems, setProblems] = useState<string[]>([]);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const file = new FormData(form).get("file");
        if (!(file instanceof File) || file.size === 0) {
            setProblems([t("cv.upload.chooseFile")]);
            return;
        }

        setBusy(true);
        setProblems([]);
        try {
            await upload(file);
            form.reset();
        } catch (error) {
            setProblems(describeUploadError(error, t("cv.upload.failed")));
        } finally {
            setBusy(false);
        }
    }

    return { busy, problems, handleSubmit };
}