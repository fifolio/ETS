import { ELEMENT_NODE, FNV_OFFSET, MAX_DEPTH, ROOT_PATH, TEXT_NODE } from "~constants/lab"
import type { NodeMap, NodeRecord } from "~types/lab"

import { appendPreview } from "./append-preview"
import { childPath } from "./child-path"
import { hashText, mixHash } from "./hash-text"
import { isSkipped } from "./is-skipped"
import { normalizeText } from "./normalize-text"

export function scanPage(root: Element = document.body): NodeMap {
  const nodes: NodeMap = new Map()
  visit(root, ROOT_PATH, 0, nodes)
  return nodes
}

function visit(element: Element, path: string, depth: number, nodes: NodeMap): NodeRecord {
  let hash = FNV_OFFSET
  let length = 0
  let preview = ""
  let index = 0

  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === TEXT_NODE) {
      const text = normalizeText(child.nodeValue)
      if (!text) continue
      hash = hashText(hash, text)
      length += text.length
      preview = appendPreview(preview, text)
    } else if (child.nodeType === ELEMENT_NODE) {
      const childElement = child as Element
      const childIndex = index++
      if (depth >= MAX_DEPTH || isSkipped(childElement)) continue
      const record = visit(childElement, childPath(path, childElement, childIndex), depth + 1, nodes)
      hash = mixHash(hash, record.hash)
      length += record.length
      preview = appendPreview(preview, record.preview)
    }
  }

  const record: NodeRecord = { hash, length, preview }
  if (length > 0) nodes.set(path, record)
  return record
}