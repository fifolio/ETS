import { ERROR_ACTION } from "~constants/evaluation"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

import { cancelCountdown } from "./cancel-countdown"
import { evaluateNow } from "./evaluate-now"
import { runErrorAction } from "./run-error-action"

export function handleStatusClick(job: JobPageRef | null): void {
  if (!job) return
  const { phase, error } = useWidgetStore.getState()
  if (phase === "ready") void evaluateNow(job)
  else if (phase === "countdown") cancelCountdown()
  else if (phase === "error") runErrorAction(ERROR_ACTION[error ?? "failed"], job)
}