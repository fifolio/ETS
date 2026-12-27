import type { ReadComparison, ReadSnapshot } from "~types/job"

/** What two reads of a board tell about how it shows jobs. */
export function compareReads(previous: ReadSnapshot | null, current: ReadSnapshot): ReadComparison {
  if (!previous) return "first"
  const addressChanged = previous.href !== current.href
  const contentChanged = previous.fingerprint !== current.fingerprint
  if (addressChanged && contentChanged) return "address"
  if (contentChanged) return "content"
  return addressChanged ? "reload" : "same"
}
