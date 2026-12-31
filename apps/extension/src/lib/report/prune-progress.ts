import { MAX_REPORT_PROGRESS, REPORT_PROGRESS_TTL_MS } from "~constants/report"
import type { ReportProgressMap } from "~types/report"

/** Drops old entries, and keeps only the newest ones. */
export function pruneProgress(map: ReportProgressMap, now: number): ReportProgressMap {
  const fresh = Object.entries(map).filter(([, progress]) => now - progress.updatedAt <= REPORT_PROGRESS_TTL_MS)
  fresh.sort((a, b) => b[1].updatedAt - a[1].updatedAt)
  return Object.fromEntries(fresh.slice(0, MAX_REPORT_PROGRESS))
}
