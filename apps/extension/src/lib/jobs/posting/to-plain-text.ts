const TAG = /<\/?[a-z][^>]*>/i

function decode(html: string): string {
  const spaced = html
    .replace(/<\s*br\s*\/?>/gi, "\n")
    .replace(/<\s*li[^>]*>/gi, "\n- ")
    .replace(/<\/\s*(p|div|h[1-6]|ul|ol|tr|section)\s*>/gi, "\n")
  return new DOMParser().parseFromString(spaced, "text/html").body.textContent ?? ""
}

/** The text of a description that may contain HTML (even HTML written twice as entities). */
export function toPlainText(value: string): string {
  let text = decode(value)
  if (TAG.test(text)) text = decode(text)
  return text
}
