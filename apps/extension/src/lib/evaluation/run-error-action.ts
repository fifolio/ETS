import { OPEN_DIALOG_EVENT } from "~constants/page-events"
import { DASHBOARD_URL, SETTINGS_URL } from "~constants/env"
import { announce } from "~lib/events/announce"
import type { ErrorAction } from "~types/evaluation"
import type { JobPageRef } from "~types/job"

import { startForJob } from "./start-for-job"

export function runErrorAction(action: ErrorAction, job: JobPageRef): void {
  switch (action) {
    case "retry":
      void startForJob(job)
      break
    case "login":
      announce(OPEN_DIALOG_EVENT)
      break
    case "dashboard":
      window.open(DASHBOARD_URL, "_blank", "noopener")
      break
    case "settings":
      window.open(SETTINGS_URL, "_blank", "noopener")
      break
    case "reload":
      window.location.reload()
      break
  }
}