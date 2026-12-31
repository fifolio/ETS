import { REPORT_PROGRESS_KEY } from "~constants/report"
import { writeLocal } from "~lib/storage/local-store"

import { loadProgressMap } from "./load-progress-map"
import { removeProgress } from "./remove-progress"

/** The job works now: forget what was tried. Writes nothing when there was nothing. */
export async function clearProgress(key: string): Promise<void> {
  const map = await loadProgressMap()
  if (!(key in map)) return
  await writeLocal(REPORT_PROGRESS_KEY, removeProgress(map, key))
}
