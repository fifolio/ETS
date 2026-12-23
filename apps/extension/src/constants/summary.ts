import type { MessageKey } from "~types/i18n"

/** Shown in a stat tile while the number is loading or unknown. */
export const PLACEHOLDER = "—"

export const TIME_UNIT_KEYS: Record<"hours" | "minutes", MessageKey> = {
  hours: "ext.stats.unitHours",
  minutes: "ext.stats.unitMinutes"
}

/** The sentence that explains each unit's abbreviation. */
export const TIME_LEGEND_KEYS: Record<"hours" | "minutes", MessageKey> = {
  hours: "ext.stats.legendHours",
  minutes: "ext.stats.legendMinutes"
}