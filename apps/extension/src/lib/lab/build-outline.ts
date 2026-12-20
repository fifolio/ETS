import { MAX_ATTRIBUTE_LENGTH, MAX_OUTLINE_LENGTH, MAX_SIBLINGS_SHOWN, MAX_TEXT_SHOWN, ROOT_PATH } from "~constants/lab"
import type { NodeMap, Outline, OutlineContext, OutlineItem } from "~types/lab"

import { clip } from "./clip"
import { collectChildren } from "./collect-children"
import { countChanged } from "./count-changed"
import { describeElement } from "./describe-element"
import { isChanged } from "./is-changed"

/**
 * A compact outline of the elements whose text differs between the first job and this one.
 * Unchanged parts (menus, footers, ads) are left out, and long runs of similar siblings are folded.
 */
export function buildOutline(root: Element, current: NodeMap, previous: NodeMap): Outline {
  const context: OutlineContext = { current, previous, lines: [], size: 0, truncated: false }
  emit(root, ROOT_PATH, 0, context)
  return {
    text: context.lines.join("\n"),
    changedCount: countChanged(current, previous),
    truncated: context.truncated
  }
}

function push(context: OutlineContext, depth: number, line: string): void {
  if (context.truncated) return
  const text = `${"  ".repeat(depth)}${line}`
  context.size += text.length + 1
  if (context.size > MAX_OUTLINE_LENGTH) {
    context.truncated = true
    return
  }
  context.lines.push(text)
}

function emit(element: Element, path: string, depth: number, context: OutlineContext): void {
  if (context.truncated || !isChanged(path, context.current, context.previous)) return
  const record = context.current.get(path)
  if (!record) return

  const items = collectChildren(element, path, context)
  if (!items.some((item) => item.kind === "element")) {
    const was = context.previous.get(path)?.preview
    const before = was ? ` was "${clip(was, MAX_TEXT_SHOWN)}"` : ""
    push(context, depth, `${describeElement(element)} len=${record.length} now "${clip(record.preview, MAX_TEXT_SHOWN)}"${before}`)
    return
  }

  push(context, depth, `${describeElement(element)} len=${record.length}`)
  emitItems(items, depth + 1, context)
}

function emitItems(items: OutlineItem[], depth: number, context: OutlineContext): void {
  const shown = new Map<string, number>()
  const folded = new Map<string, number>()

  for (const item of items) {
    if (item.kind === "text") {
      push(context, depth, `"${clip(item.text, MAX_TEXT_SHOWN)}"`)
      continue
    }
    const signature = `${item.element.localName}.${item.element.getAttribute("class") ?? ""}`
    const count = shown.get(signature) ?? 0
    if (count >= MAX_SIBLINGS_SHOWN) {
      folded.set(signature, (folded.get(signature) ?? 0) + 1)
      continue
    }
    shown.set(signature, count + 1)
    emit(item.element, item.path, depth, context)
  }

  for (const [signature, count] of folded) {
    push(context, depth, `... ${count} more like ${clip(signature, MAX_ATTRIBUTE_LENGTH)}`)
  }
}