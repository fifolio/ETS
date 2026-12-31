import type { ReportProgress } from "~types/report"

import { loadProgressMap } from "./load-progress-map"

export async function readProgress(key: string): Promise<ReportProgress | null> {
  return (await loadProgressMap())[key] ?? null
}
