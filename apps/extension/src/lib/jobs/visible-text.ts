const SKIPPED = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"])

/** Lower-cased text with single spaces, for comparing what a page shows. */
export function squash(text: string): string {
  return text.replace(/\s+/g, " ").trim().toLowerCase()
}

/** The text a visitor can read on the page: no scripts and no styles. */
export function visibleText(root: ParentNode): string {
  const start: Node = root.querySelector("body") ?? (root as unknown as Node)
  const owner = start.ownerDocument ?? (start as Document)
  const walker = owner.createTreeWalker(start, NodeFilter.SHOW_TEXT)
  const parts: string[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const tag = node.parentElement?.tagName
    if (tag && SKIPPED.has(tag)) continue
    parts.push(node.nodeValue ?? "")
  }
  return squash(parts.join(" "))
}
