import { KEPT_ATTRIBUTES, MAX_ATTRIBUTE_LENGTH, MAX_HREF_LENGTH } from "~constants/lab"

import { clip } from "./clip"

export function describeElement(element: Element): string {
  const parts: string[] = []
  for (const { name, value } of Array.from(element.attributes)) {
    if (KEPT_ATTRIBUTES.has(name) || name.startsWith("data-")) {
      parts.push(`${name}="${clip(value, MAX_ATTRIBUTE_LENGTH)}"`)
    } else if (name === "href") {
      parts.push(`href="${clip(value, MAX_HREF_LENGTH)}"`)
    }
  }
  return `<${element.localName}${parts.length ? ` ${parts.join(" ")}` : ""}>`
}