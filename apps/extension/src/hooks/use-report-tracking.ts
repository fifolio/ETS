import { useEffect } from "react"

import { clearProgress } from "~lib/report/clear-progress"
import { jobKey } from "~lib/report/job-key"
import { markAwayFrom } from "~lib/report/mark-away-from"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

/**
 * Keeps the report steps honest while the user browses:
 * - a verdict means the job works now, so what was tried for it is forgotten;
 * - opening a different job completes the "back and forth" step of the job that waited for it.
 */
export function useReportTracking(job: JobPageRef | null): void {
  const phase = useWidgetStore((state) => state.phase)
  const key = job ? jobKey(job.board, job.jobId) : null

  useEffect(() => {
    if (key) void markAwayFrom(key)
  }, [key])

  useEffect(() => {
    if (key && phase === "verdict") void clearProgress(key)
  }, [key, phase])
}
