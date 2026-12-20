import { COUNTDOWN_SECONDS, COUNTDOWN_TICK_MS } from "~constants/evaluation"
import { sleep } from "~lib/async/sleep"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

import { isJobCurrent } from "./is-job-current"
import { isActiveRun } from "./run-token"

export async function runCountdown(job: JobPageRef, runId: number): Promise<boolean> {
  for (let seconds = COUNTDOWN_SECONDS; seconds > 0; seconds--) {
    if (!isActiveRun(runId) || !isJobCurrent(job)) return false
    useWidgetStore.getState().showCountdown(seconds)
    await sleep(COUNTDOWN_TICK_MS)
  }
  return isActiveRun(runId) && isJobCurrent(job)
}