import { STABLE_ATTRIBUTES } from "~constants/capture"

const SHOWN_ATTRIBUTES = [...STABLE_ATTRIBUTES, "itemprop", "role", "aria-label", "name"]

function classesOf(el: Element): string[] {
  return (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean)
}

/** Tag and classes only. Used to group look-alike siblings. */
export function signatureOf(el: Element): string {
  const classes = classesOf(el).sort().join(".")
  return `${el.tagName.toLowerCase()}${classes ? `.${classes}` : ""}`
}

/** `div#id.class1.class2[data-x=value]`, short enough to scan. */
export function labelOf(el: Element): string {
  const tag = el.tagName.toLowerCase()
  const id = el.id ? `#${el.id}` : ""
  const classes = classesOf(el).slice(0, 4).map((name) => `.${name}`).join("")
  const attributes = SHOWN_ATTRIBUTES.flatMap((name) => {
    const value = el.getAttribute(name)
    return value ? [`[${name}=${value.slice(0, 40)}]`] : []
  })
  return `${tag}${id}${classes}${attributes.join("")}`
}
