export function formatRenewalDate(iso: string, language: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat(language, { dateStyle: "medium" }).format(date)
}