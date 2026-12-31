import { OPEN_REPORT_EVENT } from "~constants/report"
import { useReportStore } from "~stores/report/report-store"

import { usePageEvent } from "./use-page-event"

/** Opens the report dialog when the widget's report circle is clicked. */
export function useReportEvent(): void {
  const show = useReportStore((state) => state.show)
  usePageEvent(OPEN_REPORT_EVENT, () => void show())
}
