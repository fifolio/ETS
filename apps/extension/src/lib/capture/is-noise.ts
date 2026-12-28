import { NOISE, SKIPPED_TAGS } from "~constants/capture"

export function isSkippedTag(el: Element): boolean {
  return SKIPPED_TAGS.has(el.tagName.toUpperCase())
}

export function isNoise(el: Element): boolean {
  return NOISE.test(`${el.id} ${el.getAttribute("class") ?? ""}`)
}

export function isHidden(el: Element): boolean {
  if (el.hasAttribute("hidden")) return true
  try {
    const style = el.ownerDocument.defaultView?.getComputedStyle(el)
    return style?.display === "none" || style?.visibility === "hidden"
  } catch {
    return false
  }
}

/** True for anything the capture leaves out. */
export function isLeftOut(el: Element): boolean {
  return isSkippedTag(el) || isNoise(el) || isHidden(el)
}
