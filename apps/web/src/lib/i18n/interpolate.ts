import type { TranslateParams } from "@/types/i18n";

/** Fills {name} placeholders in one pass. A placeholder without a value stays visible. */
export function interpolate(template: string, params?: TranslateParams): string {
  if (!params) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
  );
}