import { LOGGED_OUT_STATE } from "~constants/auth"
import { ensureRegistered } from "~lib/auth/ensure-registered"
import { getSession } from "~lib/auth/session-store"
import type { AuthState } from "~types/auth"
import type { BackgroundResponse } from "~types/messages"

export async function handleAuthState(): Promise<BackgroundResponse<AuthState>> {
  if (!(await getSession())) return { ok: true, data: LOGGED_OUT_STATE }
  const registered = await ensureRegistered()
  const session = await getSession() // ensureRegistered may have found the session ended
  if (!session) return { ok: true, data: LOGGED_OUT_STATE }
  return { ok: true, data: { loggedIn: true, email: session.email, registered } }
}