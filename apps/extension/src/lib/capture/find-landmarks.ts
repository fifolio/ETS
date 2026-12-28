import { MAX_CHAIN } from "~constants/capture"
import type { Landmark, LandmarkChain } from "~types/capture"
import { collapseText } from "./collapse-text"
import { labelOf } from "./element-label"
import { isLeftOut } from "./is-noise"
import { suggestSelector } from "./suggest-selector"

function isVisible(el: Element): boolean {
  for (let node: Element | null = el; node; node = node.parentElement) {
    if (isLeftOut(node)) return false
  }
  return true
}

function directTextLength(el: Element): number {
  let length = 0
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === 3) length += collapseText(child.nodeValue ?? "").length
  }
  return length
}

function chainOf(el: Element, stop?: Element): Landmark[] {
  const chain: Landmark[] = []
  for (let node: Element | null = el; node && node.tagName !== "BODY" && chain.length < MAX_CHAIN; node = node.parentElement) {
    chain.push({
      label: labelOf(node),
      textLength: collapseText(node.textContent ?? "").length,
      selector: suggestSelector(node)
    })
    if (node === stop) break
  }
  return chain
}

function commonAncestor(a: Element, b: Element): Element | null {
  for (let node: Element | null = a; node; node = node.parentElement) {
    if (node.contains(b)) return node
  }
  return null
}

/** Where the title and the description live, with the parents that hold them. */
export function findLandmarks(doc: Document): LandmarkChain[] {
  const body = doc.body
  if (!body) return []
  const result: LandmarkChain[] = []

  const heading = Array.from(body.querySelectorAll("h1")).find(
    (el) => isVisible(el) && collapseText(el.textContent ?? "").length > 0
  )
  if (heading) result.push({ title: "First visible h1 (usually the job title)", chain: chainOf(heading) })

  let longest: Element | null = null
  let best = 0
  for (const el of Array.from(body.querySelectorAll("*"))) {
    const length = directTextLength(el)
    if (length > best && isVisible(el)) {
      best = length
      longest = el
    }
  }
  if (longest) result.push({ title: `Element with the most text written directly in it (${best})`, chain: chainOf(longest) })

  if (heading && longest) {
    const shared = commonAncestor(heading, longest)
    if (shared && shared.tagName !== "BODY") {
      result.push({ title: "Smallest element holding both", chain: chainOf(shared) })
    }
  }
  return result
}
