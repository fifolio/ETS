import type { AuthErrorCode } from "~types/auth"
import type { MessageKey } from "~types/i18n"

export const AUTH_ERROR_KEYS: Record<AuthErrorCode, MessageKey> = {
  "invalid-credentials": "ext.login.invalidCredentials",
  "rate-limited": "ext.login.rateLimited",
  blocked: "ext.login.blocked",
  unreachable: "ext.login.unreachable",
  failed: "ext.login.failed",
  "reload-needed": "ext.verdict.reloadNeeded"
}