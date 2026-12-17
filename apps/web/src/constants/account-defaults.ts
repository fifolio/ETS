import type {
    AccountPrefs,
    SubscriptionPlan,
    ThemePreference,
} from "@/types/account";

export const THEMES: ThemePreference[] = ["light", "dark"];
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = ["students", "careershift", "urgent"];
export const DEFAULT_AUTO_EVALUATE = false;

// Set automatically at sign-up; the user is never asked for these.
export const DEFAULT_ACCOUNT_PREFS: AccountPrefs = {
    theme: "light",
    language: "en",
    autoEvaluate: DEFAULT_AUTO_EVALUATE,
};

// Keep in sync with SETUP_DEADLINE_HOURS in the API settings.
export const SETUP_DEADLINE_HOURS = 48;