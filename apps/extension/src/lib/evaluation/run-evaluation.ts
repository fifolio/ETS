import { EVALUATING_AFTER_MS } from "~constants/evaluation"
import { waitForJobContent } from "~lib/jobs/wait-for-job-content"
import { sendToBackground } from "~lib/messaging/send-to-background"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { EvaluationResult } from "~types/evaluation"
import type { JobPageRef } from "~types/job"

import { isJobCurrent } from "./is-job-current"
import { lastRead } from "./last-read"
import { isActiveRun } from "./run-token"
import { toEvaluationError } from "./to-evaluation-error"

export async function runEvaluation(job: JobPageRef, runId: number): Promise<void> {
  const widget = useWidgetStore.getState()
  const isCurrent = () => isActiveRun(runId) && isJobCurrent(job)

  widget.showProgress("collecting")
  const content = await waitForJobContent(job.board, { previousText: lastRead.text, isCurrent })
  if (!isCurrent()) return // the user moved on: nothing to report
  if (!content) {
    widget.showError("cannot-read")
    return
  }
  lastRead.text = content.text

  widget.showProgress("analyzing")
  const timer = setTimeout(() => {
    if (isActiveRun(runId)) widget.showProgress("evaluating")
  }, EVALUATING_AFTER_MS)

  const response = await sendToBackground<EvaluationResult>({
    type: "evaluate-job",
    jobUrl: job.url,
    jobTitle: content.title,
    jobText: content.text
  })
  clearTimeout(timer)
  if (!isActiveRun(runId)) return

  if (response.ok === true) widget.showVerdict(response.data)
  else widget.showError(toEvaluationError(response.error))
}