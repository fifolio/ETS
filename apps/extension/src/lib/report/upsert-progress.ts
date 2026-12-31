import type { ReportProgress, ReportProgressMap } from "~types/report"

import { emptyProgress } from "./empty-progress"
import { pruneProgress } from "./prune-progress"

/** The map with `patch` applied to the job's progress (created when missing). */
export function upsertProgress(
  map: ReportProgressMap,
  key: string,
  patch: Partial<Omit<ReportProgress, "updatedAt">>,
  now: number
): ReportProgressMap {
  const current = map[key] ?? emptyProgress(now)
  return pruneProgress({ ...map, [key]: { ...current, ...patch, updatedAt: now } }, now)
}
