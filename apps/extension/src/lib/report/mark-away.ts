import type { ReportProgressMap } from "~types/report"

/** The user opened a job other than the ones waiting for it: those steps are done. */
export function markAway(map: ReportProgressMap, currentKey: string, now: number): ReportProgressMap {
  const next: ReportProgressMap = {}
  for (const [key, progress] of Object.entries(map)) {
    const leftIt = key !== currentKey && progress.switchState === "waiting"
    next[key] = leftIt ? { ...progress, switchState: "away", updatedAt: now } : progress
  }
  return next
}
