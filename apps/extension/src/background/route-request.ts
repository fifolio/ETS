import { failure } from "~lib/messaging/failure"
import type { BackgroundRequest, BackgroundResponse } from "~types/messages"

import { handleApiHealth } from "./handlers/api-health"
import { handleAuthState } from "./handlers/auth-state"
import { handleLogin } from "./handlers/login"
import { handleLogout } from "./handlers/logout"
import { handleLoadPreferences } from "./handlers/load-preferences"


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
    case "logout":
      return handleLogout()
    default:
      return Promise.resolve(failure("failed"))
  }
}