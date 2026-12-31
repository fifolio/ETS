import { failure } from "~lib/messaging/failure"
import type { BackgroundRequest, BackgroundResponse } from "~types/messages"

import { handleApiHealth } from "./handlers/api-health"
import { handleAuthState } from "./handlers/auth-state"
import { handleLogin } from "./handlers/login"
import { handleLogout } from "./handlers/logout"
import { handleLoadPreferences } from "./handlers/load-preferences"
import { handleLoadSummary } from "./handlers/load-summary"
import { handleUpdatePreferences } from "./handlers/update-preferences"
import { handleEvaluateJob } from "./handlers/evaluate-job"
import { handleLookupEvaluation } from "./handlers/lookup-evaluation"
import { handleSendPageReport } from "./handlers/send-page-report"

export function routeRequest(request: BackgroundRequest): Promise<BackgroundResponse<unknown>> {
  switch (request.type) {
    case "api-health":
      return handleApiHealth()
    case "auth-state":
      return handleAuthState()
    case "login":
      return handleLogin(request.email, request.password)
    case "load-preferences":
      return handleLoadPreferences()
    case "update-preferences":
      return handleUpdatePreferences(request.patch)
    case "load-summary":
      return handleLoadSummary()
    case "lookup-evaluation":
      return handleLookupEvaluation(request.url)
    case "evaluate-job":
      return handleEvaluateJob(request)
    case "send-page-report":
      return handleSendPageReport(request)
    case "logout":
      return handleLogout()
    default:
      return Promise.resolve(failure("failed"))
  }
}