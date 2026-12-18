import { AUTH_ERROR_CODES } from "~constants/auth"
import type { AuthErrorCode } from "~types/auth"

export function toAuthError(error: string): AuthErrorCode {
  if (error.includes("context invalidated")) return "reload-needed"
  return (AUTH_ERROR_CODES as readonly string[]).includes(error) ? (error as AuthErrorCode) : "failed"
}