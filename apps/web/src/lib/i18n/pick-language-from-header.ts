import { resolveLanguage } from "@/lib/i18n/resolve-language";

/** The best supported language of an Accept-Language header ("fr-CA,fr;q=0.9,en;q=0.8"), or null. */
export function pickLanguageFromHeader(header: string | null | undefined, supported: string[]): string | null {
  if (!header) {
    return null;
  }
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
      const quality = q ? Number(q.slice(2)) : 1;
      return { tag, quality: Number.isFinite(quality) ? quality : 0 };
    })
    .filter((item) => item.tag && item.quality > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of ranked) {
    const found = resolveLanguage(tag, supported);
    if (found) {
      return found;
    }
  }
  return null;
}