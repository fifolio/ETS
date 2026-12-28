import { REPEAT_SHOWN } from "~constants/capture"
import type { OutlineNode } from "~types/capture"

/** The outline as indented lines. Stops at `limit` characters. */
export function renderOutline(root: OutlineNode, limit: number): { text: string; truncated: boolean } {
  const lines: string[] = []
  let size = 0
  let truncated = false

  function add(line: string): boolean {
    if (size + line.length > limit) {
      truncated = true
      return false
    }
    lines.push(line)
    size += line.length + 1
    return true
  }

  function visit(node: OutlineNode, indent: string): boolean {
    const preview = node.preview ? ` "${node.preview}"` : ""
    if (!add(`${indent}${node.label} [${node.textLength}]${preview}`)) return false
    const totals = new Map<string, number>()
    for (const child of node.children) totals.set(child.signature, (totals.get(child.signature) ?? 0) + 1)
    const seen = new Map<string, number>()
    for (const child of node.children) {
      const count = (seen.get(child.signature) ?? 0) + 1
      seen.set(child.signature, count)
      if (count > REPEAT_SHOWN) continue
      if (!visit(child, `${indent}  `)) return false
      const total = totals.get(child.signature) ?? 0
      if (count === REPEAT_SHOWN && total > REPEAT_SHOWN) {
        if (!add(`${indent}  … ${total - REPEAT_SHOWN} more like ${child.signature}`)) return false
      }
    }
    return true
  }

  visit(root, "")
  if (truncated) lines.push("… (outline cut: too long)")
  return { text: lines.join("\n"), truncated }
}
