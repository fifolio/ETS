import { REPORT_PROGRESS_KEY } from "~constants/report"
import { writeLocal } from "~lib/storage/local-store"
import type { ReportProgress } from "~types/report"

import { loadProgressMap } from "./load-progress-map"
import { upsertProgress } from "./upsert-progress"

/** Merges `patch` into the job's progress, saves it, and returns the saved progress. */
export async function saveProgress(
  key: string,
  patch: Partial<Omit<ReportProgress, "updatedAt">>
): Promise<ReportProgress> {
  const map = upsertProgress(await loadProgressMap(), key, patch, Date.now())
  await writeLocal(REPORT_PROGRESS_KEY, map)
  return map[key]
}
