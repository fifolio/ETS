import type { SubscriptionPlan } from "@/types/account";

/** What GET /account/summary returns. The credit and savings fields are null until the email is verified. */
export interface AccountSummary {
    email: string;
    verified: boolean;
    plan: SubscriptionPlan;
    has_cv: boolean;
    credits_allowance: number;
    credits_total: number | null;
    credits_used_today: number | null;
    renews_at: string | null;
    evaluations_total: number | null;
    minutes_saved: number | null;
    currency: string;
    currency_symbol: string;
    cash_saved: number | null;
}
