import { useCallback, useState } from "react";

import { DEFAULT_ANALYTICS_PERIOD } from "@/constants/analytics-cues";
import { useBillingData } from "@/hooks/use-billing-data";
import { getAnalytics } from "@/services/analytics/get-analytics";
import type { AnalyticsPeriod } from "@/types/analytics";

export function useAnalytics() {
    const [period, setPeriod] = useState<AnalyticsPeriod>(DEFAULT_ANALYTICS_PERIOD);
    const load = useCallback(() => getAnalytics(period), [period]);
    // Reloads when the billing version changes, so a new evaluation shows up by itself.
    const { data, error } = useBillingData(load, "app.errors.loadAnalytics");
    return { data, error, period, setPeriod };
}
