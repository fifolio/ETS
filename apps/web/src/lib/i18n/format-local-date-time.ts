/** A date and time in the page language. A language the browser can't format falls back to its default. */
export function formatLocalDateTime(date: Date, language: string): string {
  try {
    return date.toLocaleString(language);
  } catch {
    return date.toLocaleString();
  }
}