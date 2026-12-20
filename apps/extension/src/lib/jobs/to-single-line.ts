export function toSingleLine(text: string): string {
  return text.replace(/\s+/g, " ").trim()
}