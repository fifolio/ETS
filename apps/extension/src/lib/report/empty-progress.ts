import type { ReportProgress } from "~types/report"

export function emptyProgress(now: number): ReportProgress {
  return { reloaded: false, switchState: "none", reference: null, updatedAt: now }
}
