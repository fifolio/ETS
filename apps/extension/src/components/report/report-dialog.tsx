import { useEscapeKey } from "~hooks/use-escape-key"
import { useReportEvent } from "~hooks/use-report-event"
import { useTranslate } from "~hooks/use-translate"
import { currentStep } from "~lib/report/current-step"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useReportStore } from "~stores/report/report-store"

import { ReportSent } from "./report-sent"
import { ReportSteps } from "./report-steps"
import { StepReload } from "./step-reload"
import { StepSend } from "./step-send"
import { StepSwitch } from "./step-switch"

/** The report dialog: reload, back and forth, then send. Opened from the widget's report circle. */
export function ReportDialog() {
  const t = useTranslate()
  const open = useReportStore((state) => state.open)
  const progress = useReportStore((state) => state.progress)
  const close = useReportStore((state) => state.close)
  const direction = usePreferencesStore((state) => state.direction)
  const theme = usePreferencesStore((state) => state.theme)
  useReportEvent()
  useEscapeKey(open, close)

  if (!open || !progress) return null
  const step = currentStep(progress)
  const stop = (event: { stopPropagation: () => void }) => event.stopPropagation()

  return (
    <div className="ets-modal" data-theme={theme} onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ets-report-title"
        className="ets-dialog"
        dir={direction}
        onClick={stop}
        onKeyDown={stop}
        onKeyUp={stop}>
        <div className="ets-dialog__content">
          <header className="ets-dialog__header">
            <h1 id="ets-report-title" className="ets-dialog__title">
              {t("ext.report.title")}
            </h1>
            <button type="button" className="ets-icon-btn" aria-label={t("ext.dialog.close")} onClick={close}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <div className="ets-report">
            <ReportSteps step={step} />
            {step === "reload" && <StepReload />}
            {step === "switch" && <StepSwitch />}
            {step === "send" && <StepSend />}
            {step === "sent" && <ReportSent />}
          </div>
        </div>
      </div>
    </div>
  )
}
