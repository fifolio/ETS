import { useEffect, useState } from "react";

import { getJobDetail } from "@/services/jobs-history/get-job-detail";
import { setJobAction } from "@/services/jobs-history/set-job-action";
import type { EvaluationDetail } from "@/types/jobs-history";

export function useJobDetail(id: string, onMarked: (id: string, action: string | null) => void) {
    const [detail, setDetail] = useState<EvaluationDetail | null>(null);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let current = true;
        setDetail(null);
        getJobDetail(id)
            .then((result) => current && setDetail(result))
            .catch((err) => current && setError(err instanceof Error ? err.message : "app.errors.loadJobDetail"));
        return () => {
            current = false;
        };
    }, [id]);

    async function mark(action: string | null) {
        setSaving(true);
        setError("");
        try {
            await setJobAction(id, action);
            setDetail((old) => (old ? { ...old, action } : old));
            onMarked(id, action);
        } catch (err) {
            setError(err instanceof Error ? err.message : "app.errors.saveJobAction");
        } finally {
            setSaving(false);
        }
    }

    return { detail, error, saving, mark };
}
