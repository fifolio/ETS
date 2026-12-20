import { ELEMENT_NODE, TEXT_NODE } from "~constants/lab"
import type { OutlineContext, OutlineItem } from "~types/lab"

import { childPath } from "./child-path"
import { isChanged } from "./is-changed"
import { isSkipped } from "./is-skipped"
import { normalizeText } from "./normalize-text"

/** The text pieces and the changed child elements of an element, in page order. */
export function collectChildren(element: Element, path: string, context: OutlineContext): OutlineItem[] {
  const items: OutlineItem[] = []
  let index = 0
  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === TEXT_NODE) {
      const text = normalizeText(child.nodeValue)
      if (text) items.push({ kind: "text", text })
    } else if (child.nodeType === ELEMENT_NODE) {
      const childElement = child as Element
      const childIndex = index++
      if (isSkipped(childElement)) continue
      const pathOfChild = childPath(path, childElement, childIndex)
      if (isChanged(pathOfChild, context.current, context.previous)) {
        items.push({ kind: "element", element: childElement, path: pathOfChild })
      }
    }
  }
  return items
}