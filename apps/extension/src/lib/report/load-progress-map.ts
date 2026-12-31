import { REPORT_PROGRESS_KEY } from "~constants/report"
import { readLocal } from "~lib/storage/local-store"
import type { ReportProgressMap } from "~types/report"

import { pruneProgress } from "./prune-progress"

export async function loadProgressMap(): Promise<ReportProgressMap> {
  return pruneProgress((await readLocal<ReportProgressMap>(REPORT_PROGRESS_KEY)) ?? {}, Date.now())
}
