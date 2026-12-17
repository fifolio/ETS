"use client";

import { useState } from "react";

import { DEFAULT_AUTO_EVALUATE } from "@/constants/account-defaults";
import { saveAccountPrefs } from "@/services/account/save-account-prefs";
import { useAuthStore } from "@/stores/auth/auth-store";

type SaveStatus = "" | "saved" | "failed";

export function useAutoEvaluate() {
    const user = useAuthStore((state) => state.user);
    const loadSession = useAuthStore((state) => state.loadSession);
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState<SaveStatus>("");

    const enabled = user?.prefs?.autoEvaluate === true ? true : DEFAULT_AUTO_EVALUATE;

    async function change(value: boolean) {
        if (!user || value === enabled) {
            return;
        }
        setBusy(true);
        setStatus("");
        try {
            await saveAccountPrefs(user.prefs, { autoEvaluate: value });
            // Refresh the stored account: the next preference save spreads these prefs.
            await loadSession();
            setStatus("saved");
        } catch {
            setStatus("failed");
        } finally {
            setBusy(false);
        }
    }

    return { enabled, busy, status, change };
}