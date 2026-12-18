import { TOKEN_MARGIN_MS } from "~constants/auth"
import { apiRequest } from "~lib/api/api-request"
import type { TokenData } from "~types/auth"

import { clearSession, getSession } from "./session-store"
import { tokenCache } from "./token-cache"

export async function getAccessToken(): Promise<string | null> {
  const cached = tokenCache.current
  if (cached && Date.now() < cached.expiresAt) return cached.token

  const session = await getSession()
  if (!session) return null

  const result = await apiRequest<TokenData>("/extension-auth/token", {
    method: "POST",
    sessionSecret: session.sessionSecret
  })
  if (result.status === 401) {
    await clearSession() // the session ended: the user has to log in again
    return null
  }
  if (!result.ok || !result.data) throw new Error("token-failed")

  tokenCache.current = {
    token: result.data.token,
    expiresAt: Date.now() + result.data.expires_in * 1000 - TOKEN_MARGIN_MS
  }
  return result.data.token
}