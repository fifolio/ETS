import type { PluralCategory } from "@/types/i18n";

const RULES = new Map<string, Intl.PluralRules>();

/** The language's plural category for a count: "one" and "other" in English, six in Arabic. */
export function getPluralCategory(language: string, count: number): PluralCategory {
  try {
    let rules = RULES.get(language);
    if (!rules) {
      rules = new Intl.PluralRules(language);
      RULES.set(language, rules);
    }
    return rules.select(count) as PluralCategory;
  } catch {
    return "other";
  }
}