import { STABLE_ATTRIBUTES } from "~constants/capture"

const SAFE_ID = /^[A-Za-z][\w-]*$/
const SAFE_CLASS = /^[a-z][a-z-]*$/

function quote(value: string): string {
  return `'${value.replace(/'/g, "\\'")}'`
}

/** The most stable way to name one element, on its own. */
function partOf(el: Element): string {
  const tag = el.tagName.toLowerCase()
  if (el.id && SAFE_ID.test(el.id) && !/\d{4,}/.test(el.id)) return `#${el.id}`
  for (const name of STABLE_ATTRIBUTES) {
    const value = el.getAttribute(name)
    if (value) return `${tag}[${name}=${quote(value)}]`
  }
  const itemprop = el.getAttribute("itemprop")
  if (itemprop) return `${tag}[itemprop=${quote(itemprop)}]`
  const role = el.getAttribute("role")
  const label = el.getAttribute("aria-label")
  if (role && label) return `${tag}[role=${quote(role)}][aria-label=${quote(label)}]`
  const name = el.getAttribute("name")
  if (name) return `${tag}[name=${quote(name)}]`
  const classes = (el.getAttribute("class") ?? "").split(/\s+/).filter((entry) => SAFE_CLASS.test(entry))
  return `${tag}${classes.slice(0, 3).map((entry) => `.${entry}`).join("")}`
}

function countOf(root: ParentNode, selector: string): number {
  try {
    return root.querySelectorAll(selector).length
  } catch {
    return 0
  }
}

/** A selector that matches this element alone, built from stable parts. Best effort. */
export function suggestSelector(el: Element): string {
  const root = el.ownerDocument
  let selector = partOf(el)
  let current: Element | null = el
  while (countOf(root, selector) !== 1 && current?.parentElement && current.parentElement !== root.body) {
    current = current.parentElement
    selector = `${partOf(current)} > ${selector}`
  }
  return selector
}
