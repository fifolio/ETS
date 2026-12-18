import { apiRequest } from "~lib/api/api-request"
import { ensureRegistered } from "~lib/auth/ensure-registered"
import { saveSession } from "~lib/auth/session-store"
import { tokenCache } from "~lib/auth/token-cache"
import { failure } from "~lib/messaging/failure"
import type { AuthErrorCode, AuthState, LoginData } from "~types/auth"
import type { BackgroundResponse } from "~types/messages"

import { TOKEN_MARGIN_MS } from "~constants/auth"

const ERROR_BY_STATUS: Record<number, AuthErrorCode> = {
  401: "invalid-credentials",
  403: "blocked",
  429: "rate-limited"
}

export async function handleLogin(email: string, password: string): Promise<BackgroundResponse<AuthState>> {
  const cleanEmail = email.trim()
  let result
  try {
    result = await apiRequest<LoginData>("/extension-auth/login", {
      method: "POST",
      body: { email: cleanEmail, password }
    })
  } catch {
    return failure("unreachable")
  }
  if (!result.ok || !result.data) return failure(ERROR_BY_STATUS[result.status] ?? "failed")

  tokenCache.current = {
    token: result.data.token,
    expiresAt: Date.now() + result.data.expires_in * 1000 - TOKEN_MARGIN_MS
  }
  await saveSession({ sessionSecret: result.data.session_secret, email: cleanEmail, registered: false })
  const registered = await ensureRegistered()
  return { ok: true, data: { loggedIn: true, email: cleanEmail, registered } }
}