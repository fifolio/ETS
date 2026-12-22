import type { AccountSummary, AccountSummaryDto } from "~types/summary"

export function toAccountSummary(dto: AccountSummaryDto): AccountSummary {
  return {
    email: dto.email,
    verified: dto.verified,
    plan: dto.plan,
    hasCv: dto.has_cv,
    creditsAllowance: dto.credits_allowance,
    creditsTotal: dto.credits_total,
    creditsUsedToday: dto.credits_used_today,
    renewsAt: dto.renews_at,
    evaluationsTotal: dto.evaluations_total,
    minutesSaved: dto.minutes_saved,
    currencySymbol: dto.currency_symbol,
    cashSaved: dto.cash_saved
  }
}