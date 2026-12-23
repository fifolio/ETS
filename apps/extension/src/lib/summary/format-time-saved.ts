import type { TimeSaved } from "~types/summary"

/** Time saved as a signed amount and the unit it is in: minutes under an hour, hours above. */
export function formatTimeSaved(minutes: number): TimeSaved {
  const rounded = Math.round(minutes)
  if (!Number.isFinite(minutes) || rounded < 1) return { amount: "0", unit: null }
  if (rounded < 60) return { amount: `-${rounded}`, unit: "minutes" }
  return { amount: `-${(minutes / 60).toFixed(1)}`, unit: "hours" }
}