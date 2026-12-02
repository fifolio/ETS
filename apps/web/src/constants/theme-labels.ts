import type { ThemePreference } from "@/types/account";
import type { MessageKey } from "@/types/i18n";

export const THEME_LABELS: Record<ThemePreference, MessageKey> = {
    light: "app.appearance.light",
    dark: "app.appearance.dark",
};