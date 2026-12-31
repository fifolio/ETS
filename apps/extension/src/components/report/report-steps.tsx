import { REPORT_STEP_COUNT } from "~constants/report"
import { useTranslate } from "~hooks/use-translate"
import type { ReportStep } from "~types/report"

const DONE_STEPS: Record<ReportStep, number> = { reload: 0, switch: 1, send: 2, sent: 3 }

/** Three circles: done (check), current (number, accent) and still to do (number, muted). */
export function ReportSteps({ step }: { step: ReportStep }) {
  const t = useTranslate()
  const done = DONE_STEPS[step]

  return (
    <ol className="ets-steps" aria-label={t("ext.report.stepLabel", { step: Math.min(done + 1, REPORT_STEP_COUNT), total: REPORT_STEP_COUNT })}>
      {Array.from({ length: REPORT_STEP_COUNT }, (_, index) => {
        const state = index < done ? "done" : index === done ? "current" : "todo"
        return (
          <li key={`${index}-${state}`} className="ets-steps__item" data-state={state} aria-current={state === "current" ? "step" : undefined}>
            {state === "done" ? (
              <svg width="14" height="14" viewBox="0 0 16 16" aria-label={t("ext.report.stepDone")}>
                <path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              index + 1
            )}
          </li>
        )
      })}
    </ol>
  )
}
