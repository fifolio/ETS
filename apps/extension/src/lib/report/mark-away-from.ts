import { REPORT_PROGRESS_KEY } from "~constants/report"
import { writeLocal } from "~lib/storage/local-store"

import { loadProgressMap } from "./load-progress-map"
import { markAway } from "./mark-away"

/** The user is now on `currentKey`. Jobs that were waiting for them to leave are marked away. */
export async function markAwayFrom(currentKey: string): Promise<void> {
  const map = await loadProgressMap()
  const waiting = Object.entries(map).some(([key, p]) => key !== currentKey && p.switchState === "waiting")
  if (!waiting) return
  await writeLocal(REPORT_PROGRESS_KEY, markAway(map, currentKey, Date.now()))
}
