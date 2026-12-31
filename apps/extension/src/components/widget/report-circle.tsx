import { useTranslate } from "~hooks/use-translate"
import { isReportableError } from "~lib/report/is-reportable-error"
import { openReport } from "~lib/report/open-report"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

/** Next to where WHY? appears for a verdict: a report button, only while a reportable error shows. */
export function ReportCircle({ job }: { job: JobPageRef | null }) {
  const t = useTranslate()
  const direction = usePreferencesStore((state) => state.direction)
  const phase = useWidgetStore((state) => state.phase)
  const error = useWidgetStore((state) => state.error)

  if (!job || phase !== "error" || !isReportableError(error)) return null

  return (
    <button
      type="button"
      className="ets-pill ets-pill--ghost ets-pill--icon"
      dir={direction}
      aria-label={t("ext.report.open")}
      title={t("ext.report.open")}
      onClick={() => void openReport(job, error)}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M3.5 14V2.5M3.5 3h8l-1.6 2.9L11.5 9h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
