/** "FR", "fr_CA", "pt-BR" become "fr", "fr-ca", "pt-br". Anything that isn't a language code gives null. */
export function normalizeLanguage(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const code = value.trim().toLowerCase().replace(/_/g, "-");
  return /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/.test(code) ? code : null;
}