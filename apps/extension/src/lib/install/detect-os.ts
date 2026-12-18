export function detectOs(userAgent: string): string {
  if (/Android/i.test(userAgent)) return "Android"
  if (/iPhone|iPad/i.test(userAgent)) return "iOS"
  if (/Windows/i.test(userAgent)) return "Windows"
  if (/Mac OS X|Macintosh/i.test(userAgent)) return "macOS"
  if (/CrOS/i.test(userAgent)) return "ChromeOS"
  if (/Linux/i.test(userAgent)) return "Linux"
  return "Unknown"
}