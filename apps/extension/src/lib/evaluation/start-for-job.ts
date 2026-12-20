import { sendToBackground } from "~lib/messaging/send-to-background"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { LookupData } from "~types/evaluation"
import type { JobPageRef } from "~types/job"

import { runCountdown } from "./run-countdown"
import { runEvaluation } from "./run-evaluation"
import { isActiveRun, startRun } from "./run-token"
import { toEvaluationError } from "./to-evaluation-error"

export async function startForJob(job: JobPageRef | null): Promise<void> {
  const runId = startRun()
  const widget = useWidgetStore.getState()
  if (!job) {
    widget.showIdle()
    return
  }

  widget.showProgress("collecting")
  // Read the mode every time: switching to Manual in the web app must never spend a credit.
  await usePreferencesStore.getState().load()
  if (!isActiveRun(runId)) return

  const lookup = await sendToBackground<LookupData>({ type: "lookup-evaluation", url: job.url })
  if (!isActiveRun(runId)) return
  if (lookup.ok === false) {
    widget.showError(toEvaluationError(lookup.error))
    return
  }
  if (lookup.data.result) {
    widget.showVerdict(lookup.data.result) // stored: free
    return
  }

  if (!usePreferencesStore.getState().autoEvaluate) {
    widget.showReady()
    return
  }
  if (await runCountdown(job, runId)) await runEvaluation(job, runId)
}