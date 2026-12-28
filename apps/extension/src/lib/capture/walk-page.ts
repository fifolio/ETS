import { MAX_DEPTH, TEXT_PREVIEW } from "~constants/capture"
import type { OutlineNode } from "~types/capture"
import { collapseText } from "./collapse-text"
import { labelOf, signatureOf } from "./element-label"
import { isLeftOut } from "./is-noise"

/** One pass over the page: the visible tree, without empty, hidden and noise parts. */
export function walkPage(el: Element, depth = 0): OutlineNode | null {
  if (depth > MAX_DEPTH || isLeftOut(el)) return null
  let own = ""
  const children: OutlineNode[] = []
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === 3) own += ` ${child.nodeValue ?? ""}`
    else if (child.nodeType === 1) {
      const node = walkPage(child as Element, depth + 1)
      if (node) children.push(node)
    }
  }
  const text = collapseText(own)
  const textLength = text.length + children.reduce((sum, child) => sum + child.textLength, 0)
  if (textLength === 0) return null
  return {
    label: labelOf(el),
    signature: signatureOf(el),
    textLength,
    preview: text.slice(0, TEXT_PREVIEW),
    children
  }
}
