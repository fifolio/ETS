import { PLACEHOLDER } from "~constants/summary"
import type { AccountSummary, StatTileData } from "~types/summary"

import { formatMoneySaved } from "./format-money-saved"
import { formatTimeSaved } from "./format-time-saved"

function count(value: number | null | undefined): string {
  return value === null || value === undefined ? PLACEHOLDER : String(value)
}

/** The four numbers of the dialog's "at a glance" grid. `summary` is null while loading. */
export function buildTiles(summary: AccountSummary | null): StatTileData[] {
  const minutes = summary?.minutesSaved
  const cash = summary?.cashSaved
  return [
    {
      id: "credits",
      labelKey: "ext.stats.creditsLeft",
      value: count(summary?.creditsTotal),
      tone: summary?.creditsTotal === 0 ? "danger" : "neutral"
    },
    { id: "today", labelKey: "ext.stats.usedToday", value: count(summary?.creditsUsedToday), tone: "neutral" },
    {
      id: "time",
      labelKey: "ext.stats.timeSaved",
      value: minutes === null || minutes === undefined ? PLACEHOLDER : formatTimeSaved(minutes),
      tone: "time"
    },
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