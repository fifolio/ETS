import { authorizedRequest } from "~lib/auth/authorized-request"
import { failure } from "~lib/messaging/failure"
import { toAccountSummary } from "~lib/summary/to-account-summary"
import type { BackgroundResponse } from "~types/messages"
import type { AccountSummary, AccountSummaryDto } from "~types/summary"

export async function handleLoadSummary(): Promise<BackgroundResponse<AccountSummary>> {
  try {
    const offset = new Date().getTimezoneOffset()
    const result = await authorizedRequest<AccountSummaryDto>(`/account/summary?tz_offset_minutes=${offset}`)
    if (result === null) return failure("logged-out")
    if (result.ok && result.data) return { ok: true, data: toAccountSummary(result.data) }
    return failure("failed")
  } catch {
    return failure("unreachable")
  }
}