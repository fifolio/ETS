const RULES: [string, RegExp][] = [
  ["Edge", /Edg\/([\d.]+)/],
  ["Opera", /OPR\/([\d.]+)/],
  ["Firefox", /Firefox\/([\d.]+)/],
  ["Chrome", /Chrome\/([\d.]+)/]
]

/** Brave looks like Chrome to extensions, so it is reported as Chrome. */
export function detectBrowser(userAgent: string): { name: string; version: string } {
  for (const [name, pattern] of RULES) {
    const match = pattern.exec(userAgent)
    if (match) return { name, version: match[1] }
  }
  return { name: "Unknown", version: "" }
}