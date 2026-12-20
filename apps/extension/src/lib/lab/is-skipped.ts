import { SKIPPED_TAGS } from "~constants/lab"

/** Elements that never hold job text, plus the extension's own widgets. */
export function isSkipped(element: Element): boolean {
  const name = element.localName
  return SKIPPED_TAGS.has(name) || name.startsWith("plasmo-") || element.hasAttribute("hidden")
}