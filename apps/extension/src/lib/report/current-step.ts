import type { ReportProgress, ReportStep } from "~types/report"

/**
 * The step the dialog shows. The report circle only exists while the error is on screen, so
 * opening the dialog after a step means the error came back after it.
 */
export function currentStep(progress: ReportProgress): ReportStep {
  if (progress.reference) return "sent"
  if (!progress.reloaded) return "reload"
  if (progress.switchState !== "away") return "switch"
  return "send"
}
