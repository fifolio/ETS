import type { PreferencesPatch } from "~types/preferences"
import type { ReportableError } from "~types/report"

export type BackgroundRequest =
  | { type: "api-health" }
  | { type: "auth-state" }
  | { type: "login"; email: string; password: string }
  | { type: "logout" }
  | { type: "load-preferences" }
  | { type: "update-preferences"; patch: PreferencesPatch }
  | { type: "load-summary" }
  | { type: "lookup-evaluation"; url: string }
  | { type: "evaluate-job"; jobUrl: string; jobTitle: string; jobText: string }
  | {
      type: "send-page-report"
      boardId: string
      pageUrl: string
      error: ReportableError
      reloaded: boolean
      openedAnotherJob: boolean
    }

export type BackgroundResponse<T> = { ok: true; data: T } | { ok: false; error: string }

export interface ApiHealthData {
  reachable: boolean
  status: number
}

/** Sent by the background worker to the page. */
export type ContentCommand = { type: "toggle-dialog" }

export type EvaluateJobRequest = Extract<BackgroundRequest, { type: "evaluate-job" }>

export type SendPageReportRequest = Extract<BackgroundRequest, { type: "send-page-report" }>