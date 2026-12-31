import { REPORT_CONTEXT_KEY } from "~constants/report"
import { readLocal } from "~lib/storage/local-store"
import type { ReportContext } from "~types/report"

export function readReportContext(): Promise<ReportContext | null> {
  return readLocal<ReportContext>(REPORT_CONTEXT_KEY)
}
