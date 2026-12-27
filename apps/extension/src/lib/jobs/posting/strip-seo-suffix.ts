const SPECIAL = /[.*+?^${}()|[\]\\]/g

/** "Engineer job at Acme in Paris" becomes "Engineer" when the company is Acme. */
export function stripSeoSuffix(title: string, company: string): string {
  if (!company) return title
  const suffix = new RegExp(`\\s+jobs?\\s+at\\s+${company.replace(SPECIAL, "\\$&")}\\b.*$`, "i")
  return title.replace(suffix, "").trim() || title
}
