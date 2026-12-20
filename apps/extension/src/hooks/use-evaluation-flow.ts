import { useEffect } from "react"

import { cancelRun } from "~lib/evaluation/run-token"
import { startForJob } from "~lib/evaluation/start-for-job"
import type { JobPageRef } from "~types/job"

/** Starts the flow for each job the user opens, and stops it when they leave. */
export function useEvaluationFlow(job: JobPageRef | null): void {
  const url = job?.url ?? null
  useEffect(() => {
    void startForJob(job)
    return () => cancelRun()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url])
}