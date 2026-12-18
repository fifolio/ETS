import type { AuthErrorCode, AuthState } from "~types/auth"

export const INSTALL_ID_KEY = "ets.installId"
export const SESSION_KEY = "ets.session"

/** Replace the token a little before it really expires. */
export const TOKEN_MARGIN_MS = 30_000

export const LOGGED_OUT_STATE: AuthState = { loggedIn: false, email: "", registered: false }

export const AUTH_ERROR_CODES: readonly AuthErrorCode[] = [
  "invalid-credentials", "rate-limited", "blocked", "unreachable", "failed", "reload-needed"
]