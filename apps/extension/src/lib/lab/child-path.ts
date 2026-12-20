/** The position of an element in the page, e.g. "body>div2>main0". `index` counts element children. */
export function childPath(parentPath: string, element: Element, index: number): string {
  return `${parentPath}>${element.localName}${index}`
}