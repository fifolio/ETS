import type { MessageKey } from "~types/i18n"

/** The errors a report can help with. The others the user fixes alone, or a report can't be sent. */
export type ReportableError = "cannot-read" | "failed"

/** "waiting": the user said they will open another job. "away": they did, so coming back counts. */
export type SwitchState = "none" | "waiting" | "away"

export type ReportStep = "reload" | "switch" | "send" | "sent"

/** What the user already tried for one job page. Kept in extension storage, so it survives reloads. */
export interface ReportProgress {
  reloaded: boolean
  switchState: SwitchState
  /** The ticket code once the report was sent. */
  reference: string | null
  updatedAt: number
}

export type ReportProgressMap = Record<string, ReportProgress>

/** Handed from the widget to the dialog when the report circle is clicked. */
export interface ReportContext {
  boardId: string
  jobId: string
  pageUrl: string
  error: ReportableError
}

export interface PageReportReceipt {
  reference: string
}

/** The API's answer for POST /page-reports. */
export interface PageReportReceiptDto {
  reference: string
  status: string
  email: string
}

export interface ReportState {
  open: boolean
  context: ReportContext | null
  progress: ReportProgress | null
  sending: boolean
  errorKey: MessageKey | null
}

export interface ReportActions {
  show: () => Promise<void>
  close: () => void
  reloadPage: () => Promise<void>
  waitForOtherJob: () => Promise<void>
  send: () => Promise<void>
}
