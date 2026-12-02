import type { LanguageDefinition } from "@/types/i18n";

export const LANGUAGES: Record<string, LanguageDefinition> = {
  en: { nativeName: "English", load: async () => (await import("./messages/en")).en },
  fr: { nativeName: "Français", load: async () => (await import("./messages/fr")).fr },
};