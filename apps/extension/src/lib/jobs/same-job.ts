import type { JobPageRef } from "~types/job"

export function sameJob(a: JobPageRef | null, b: JobPageRef | null): boolean {
  return a === b || (a !== null && b !== null && a.url === b.url)
}