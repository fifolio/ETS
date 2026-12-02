import { normalizeLanguage } from "@/lib/i18n/normalize-language";

/** The supported language that matches `value`: exactly, else by its main part (fr-ca gives fr). */
export function resolveLanguage(value: unknown, supported: string[]): string | null {
  const code = normalizeLanguage(value);
  if (!code) {
    return null;
  }
  if (supported.includes(code)) {
    return code;
  }
  const main = code.split("-")[0];
  return supported.includes(main) ? main : null;
}