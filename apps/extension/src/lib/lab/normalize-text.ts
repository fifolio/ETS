export function normalizeText(raw: string | null): string {
  return (raw ?? "").replace(/\s+/g, " ").trim()
}