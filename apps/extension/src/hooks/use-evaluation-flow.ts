import { useEffect } from "react"

import { PREFERENCES_CHANGED_EVENT, SESSION_CHANGED_EVENT } from "~constants/page-events"
import { onPreferencesChanged } from "~lib/evaluation/on-preferences-changed"
import { cancelRun } from "~lib/evaluation/run-token"
import { startForJob } from "~lib/evaluation/start-for-job"
import type { JobPageRef } from "~types/job"

import { usePageEvent } from "./use-page-event"

/** Starts the flow for each job the user opens, and again after a login, logout or mode change. */
export function useEvaluationFlow(job: JobPageRef | null): void {
  const url = job?.url ?? null
  useEffect(() => {
    void startForJob(job)
    return () => cancelRun()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url])

  usePageEvent(SESSION_CHANGED_EVENT, () => void startForJob(job))
  usePageEvent(PREFERENCES_CHANGED_EVENT, () => void onPreferencesChanged(job))
}