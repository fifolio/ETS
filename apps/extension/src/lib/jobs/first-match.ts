import type { TextMatch } from "~types/job"

/** The text of the first selector that matches an element with at least `minLength` characters. */
export function firstMatch(root: ParentNode, selectors: readonly string[], minLength = 1): TextMatch | null {
  for (const selector of selectors) {
    const element = root.querySelector<HTMLElement>(selector)
    const text = (element?.innerText || element?.textContent || "").trim()
    if (text.length >= minLength) return { selector, text }
  }
  return null
}