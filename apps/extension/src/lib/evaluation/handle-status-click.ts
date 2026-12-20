import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

import { cancelCountdown } from "./cancel-countdown"
import { evaluateNow } from "./evaluate-now"
import { startForJob } from "./start-for-job"

export function handleStatusClick(job: JobPageRef | null): void {
  if (!job) return
  const { phase } = useWidgetStore.getState()
  if (phase === "ready") void evaluateNow(job)
  else if (phase === "countdown") cancelCountdown()
  else if (phase === "error") void startForJob(job) // retry: also continues after a login
}