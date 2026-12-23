import { PLACEHOLDER, TIME_LEGEND_KEYS, TIME_UNIT_KEYS } from "~constants/summary"
import type { AccountSummary, StatTileData } from "~types/summary"

import { formatMoneySaved } from "./format-money-saved"
import { formatTimeSaved } from "./format-time-saved"

function count(value: number | null | undefined): string {
  return value === null || value === undefined ? PLACEHOLDER : String(value)
}

function timeTile(minutes: number | null | undefined): StatTileData {
  const base = { id: "time", labelKey: "ext.stats.timeSaved", tone: "time" } as const
  if (minutes === null || minutes === undefined) return { ...base, value: PLACEHOLDER }
  const { amount, unit } = formatTimeSaved(minutes)
  if (!unit) return { ...base, value: amount }
  return { ...base, value: amount, unitKey: TIME_UNIT_KEYS[unit], legendKey: TIME_LEGEND_KEYS[unit] }
}

/** The four numbers of the dialog's "at a glance" grid. `summary` is null while loading. */
export function buildTiles(summary: AccountSummary | null): StatTileData[] {
  const cash = summary?.cashSaved
  return [
    {
      id: "credits",
      labelKey: "ext.stats.creditsLeft",
      value: count(summary?.creditsTotal),
      tone: summary?.creditsTotal === 0 ? "danger" : "neutral"
    },
    { id: "today", labelKey: "ext.stats.usedToday", value: count(summary?.creditsUsedToday), tone: "neutral" },
    timeTile(summary?.minutesSaved),
    {
      id: "money",
      labelKey: "ext.stats.moneySaved",
      value:
        cash === null || cash === undefined || !summary
          ? PLACEHOLDER
          : formatMoneySaved(cash, summary.currencySymbol),
      tone: "money"
    }
  ]
}