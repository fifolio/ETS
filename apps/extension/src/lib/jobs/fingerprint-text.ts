/** A short stable hash of a job's text. */
export function fingerprintText(text: string): string {
  let first = 2166136261
  let second = 5381
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index)
    first = Math.imul(first ^ code, 16777619)
    second = Math.imul(second, 33) ^ code
  }
  return `${(first >>> 0).toString(16)}${(second >>> 0).toString(16)}`
}
