export type ThemePreference = "light" | "dark";
export type LanguageCode = string;
export type SubscriptionPlan = "students" | "careershift" | "urgent";

export interface AccountPrefs {
  theme: ThemePreference;
  language: LanguageCode;
  autoEvaluate?: boolean;
}