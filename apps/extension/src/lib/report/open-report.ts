import { OPEN_REPORT_EVENT, REPORT_CONTEXT_KEY } from "~constants/report"
import { announce } from "~lib/events/announce"
import { writeLocal } from "~lib/storage/local-store"
import type { JobPageRef } from "~types/job"
import type { ReportContext, ReportableError } from "~types/report"

/** The widget asks the dialog script to open the report. The context travels in storage. */
export async function openReport(job: JobPageRef, error: ReportableError): Promise<void> {
  const context: ReportContext = {
    boardId: job.board,
    jobId: job.jobId,
    pageUrl: window.location.href,
    error
  }
  await writeLocal(REPORT_CONTEXT_KEY, context)
  announce(OPEN_REPORT_EVENT)
}
