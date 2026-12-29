import { useBillingData } from "@/hooks/use-billing-data";
import { getAccountSummary } from "@/services/account/get-account-summary";

export function useAccountSummary() {
    const { data, error } = useBillingData(getAccountSummary, "app.errors.loadAccountSummary");
    return { summary: data, error };
}
