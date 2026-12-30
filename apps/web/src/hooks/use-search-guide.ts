import { useCallback, useEffect, useState } from "react";

import { LOAD_SEARCH_GUIDE_FAILURE, UPDATE_SEARCH_GUIDE_FAILURE } from "@/constants/search-guide";
import { ApiRequestError } from "@/lib/api/api-request-error";
import { getSearchGuide } from "@/services/search-guide/get-search-guide";
import { updateSearchGuide } from "@/services/search-guide/update-search-guide";
import { useAuthStore } from "@/stores/auth/auth-store";
import { useBillingStore } from "@/stores/billing/billing-store";
import { useOnboardingStore } from "@/stores/onboarding/onboarding-store";
import type { SearchGuide } from "@/types/search-guide";

/**
 * Loads the guide, and loads it again when the preferences, the CV status or the billing
 * version change. Loading never costs credits; only `update` does.
 */
export function useSearchGuide() {
    const version = useBillingStore((state) => state.version);
    const bump = useBillingStore((state) => state.bump);
    const user = useAuthStore((state) => state.user);
    const onboarding = useOnboardingStore((state) => state.status);

    const [data, setData] = useState<SearchGuide | null>(null);
    const [error, setError] = useState("");
    const [updating, setUpdating] = useState(false);
    const [updateError, setUpdateError] = useState("");
    const [outOfCredits, setOutOfCredits] = useState(false);

    useEffect(() => {
        let current = true;
        getSearchGuide()
            .then((result) => {
                if (current) {
                    setData(result);
                    setError("");
                }
            })
            .catch((err) => {
                if (current) {
                    setError(err instanceof Error ? err.message : LOAD_SEARCH_GUIDE_FAILURE);
                }
            });
        return () => {
            current = false;
        };
    }, [version, user, onboarding]);

    const update = useCallback(async () => {
        setUpdating(true);
        setUpdateError("");
        try {
            setData(await updateSearchGuide());
            setOutOfCredits(false);
            bump(); // the credits card reloads too
        } catch (err) {
            if (err instanceof ApiRequestError && err.status === 402) {
                setOutOfCredits(true);
            } else {
                setUpdateError(err instanceof Error ? err.message : UPDATE_SEARCH_GUIDE_FAILURE);
            }
        } finally {
            setUpdating(false);
        }
    }, [bump]);

    return { data, error, updating, updateError, outOfCredits, update };
}
