import type { MessageKey } from "~types/i18n"

const KEYS: Record<string, MessageKey> = {
  "logged-out": "ext.report.error.loggedOut",
  "report-limit": "ext.report.error.limit",
  unreachable: "ext.report.error.unreachable"
}

/** The message for a failed send. Anything unknown is a plain failure. */
export function reportErrorKey(error: string): MessageKey {
  return KEYS[error] ?? "ext.report.error.failed"
}
