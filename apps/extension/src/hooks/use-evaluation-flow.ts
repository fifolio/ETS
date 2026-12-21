import { useEffect } from "react"

import { SESSION_CHANGED_EVENT } from "~constants/page-events"
import { cancelRun } from "~lib/evaluation/run-token"
import { startForJob } from "~lib/evaluation/start-for-job"
import type { JobPageRef } from "~types/job"

import { usePageEvent } from "./use-page-event"

/** Starts the flow for each job the user opens, and again after a login or logout. */
export function useEvaluationFlow(job: JobPageRef | null): void {
  const url = job?.url ?? null
  useEffect(() => {
    void startForJob(job)
    return () => cancelRun()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url])

  usePageEvent(SESSION_CHANGED_EVENT, () => void startForJob(job))
}