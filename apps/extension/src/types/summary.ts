import type { MessageKey } from "~types/i18n"

/** The answer of GET /account/summary. */
export interface AccountSummaryDto {
  email: string
  verified: boolean
  plan: string
  has_cv: boolean
  credits_allowance: number
  credits_total: number | null
  credits_used_today: number | null
  renews_at: string | null
  evaluations_total: number | null
  minutes_saved: number | null
  currency: string
  currency_symbol: string
  cash_saved: number | null
}

export interface AccountSummary {
  email: string
  verified: boolean
  plan: string
  hasCv: boolean
  creditsAllowance: number
  creditsTotal: number | null
  creditsUsedToday: number | null
  renewsAt: string | null
  evaluationsTotal: number | null
  minutesSaved: number | null
  currencySymbol: string
  cashSaved: number | null
}

export type SummaryStatus = "idle" | "loading" | "ready" | "failed"

export interface SummaryStoreState {
  status: SummaryStatus
  summary: AccountSummary | null
}

export interface SummaryStoreActions {
  load: () => Promise<void>
  clear: () => void
}

export type StatTone = "neutral" | "time" | "money" | "danger"

export interface TimeSaved {
  amount: string
  unit: "hours" | "minutes" | null
}

export interface StatTileData {
  id: string
  labelKey: MessageKey
  value: string
  tone: StatTone
  /** The abbreviation shown after the value (for time saved). */
  unitKey?: MessageKey
  /** The sentence that explains `unitKey`. */
  legendKey?: MessageKey
}