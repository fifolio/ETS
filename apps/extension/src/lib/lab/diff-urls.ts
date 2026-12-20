/** The parts of the address that differ between two jobs on the same board. */
export function diffUrls(previousHref: string, currentHref: string): string[] {
  let previous: URL
  let current: URL
  try {
    previous = new URL(previousHref)
    current = new URL(currentHref)
  } catch {
    return []
  }

  const hints: string[] = []
  if (previous.hostname !== current.hostname) {
    hints.push(`host: "${previous.hostname}" -> "${current.hostname}"`)
  }

  const before = previous.pathname.split("/")
  const after = current.pathname.split("/")
  for (let i = 0; i < Math.max(before.length, after.length); i++) {
    if (before[i] !== after[i]) {
      hints.push(`path segment ${i}: "${before[i] ?? ""}" -> "${after[i] ?? ""}"`)
    }
  }

  const keys = new Set([...previous.searchParams.keys(), ...current.searchParams.keys()])
  for (const key of keys) {
    const was = previous.searchParams.get(key)
    const now = current.searchParams.get(key)
    if (was !== now) hints.push(`query "${key}": "${was ?? ""}" -> "${now ?? ""}"`)
  }
  return hints
}