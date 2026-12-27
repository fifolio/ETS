const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"
const compiled = new Map<string, RegExp>()

/** The job address pattern of a board. "{uuid}" stands for a UUID. */
export function addressPattern(source: string): RegExp {
  let pattern = compiled.get(source)
  if (!pattern) {
    pattern = new RegExp(source.replaceAll("{uuid}", UUID), "i")
    compiled.set(source, pattern)
  }
  return pattern
}
