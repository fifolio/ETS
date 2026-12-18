import { LOGGED_OUT_STATE } from "~constants/auth"
import { apiRequest } from "~lib/api/api-request"
import { clearSession, getSession } from "~lib/auth/session-store"
import type { AuthState } from "~types/auth"
import type { BackgroundResponse } from "~types/messages"

export async function handleLogout(): Promise<BackgroundResponse<AuthState>> {
  const session = await getSession()
  if (session) {
    try {
      await apiRequest("/extension-auth/logout", { method: "POST", sessionSecret: session.sessionSecret })
    } catch {
      // Offline: the local session is removed anyway.
    }
  }
  await clearSession()
  return { ok: true, data: LOGGED_OUT_STATE }
}
