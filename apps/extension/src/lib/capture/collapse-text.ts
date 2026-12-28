export function collapseText(text: string): string {
  return text.replace(/\s+/g, " ").trim()
}
