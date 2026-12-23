import { describe, expect, it } from "vitest"

import { buildTiles } from "~lib/summary/build-tiles"
import { formatMoneySaved } from "~lib/summary/format-money-saved"
import { formatTimeSaved } from "~lib/summary/format-time-saved"
import type { AccountSummary } from "~types/summary"

describe("formatTimeSaved", () => {
  it("gives minutes under an hour and hours above, with a minus", () => {
    expect(formatTimeSaved(0)).toEqual({ amount: "0", unit: null })
    expect(formatTimeSaved(0.2)).toEqual({ amount: "0", unit: null })
    expect(formatTimeSaved(45.2)).toEqual({ amount: "-45", unit: "minutes" })
    expect(formatTimeSaved(59.6)).toEqual({ amount: "-1.0", unit: "hours" })
    expect(formatTimeSaved(498)).toEqual({ amount: "-8.3", unit: "hours" })
    expect(formatTimeSaved(2010)).toEqual({ amount: "-33.5", unit: "hours" })
  })
})

describe("formatMoneySaved", () => {
  it("keeps a plain sign next to the number and spaces a symbol made of letters", () => {
    expect(formatMoneySaved(166, "$")).toBe("+$166.00")
    expect(formatMoneySaved(12.5, "€")).toBe("+€12.50")
    expect(formatMoneySaved(247.68, "DT")).toBe("+DT 247.68")
    expect(formatMoneySaved(5, "R$")).toBe("+R$ 5.00")
    expect(formatMoneySaved(3, "د.ت")).toBe("+د.ت 3.00")
  })

  it("shows no plus when nothing is saved", () => {
    expect(formatMoneySaved(0, "$")).toBe("$0.00")
    expect(formatMoneySaved(0, "DT")).toBe("DT 0.00")
  })
})

const summary = (over: Partial<AccountSummary> = {}): AccountSummary => ({
  email: "a@b.c", verified: true, plan: "students", hasCv: true, creditsAllowance: 15,
  creditsTotal: 12, creditsUsedToday: 3, renewsAt: null, evaluationsTotal: 40,
  minutesSaved: 498, currencySymbol: "$", cashSaved: 166, ...over
})

describe("buildTiles", () => {
  it("shows placeholders while loading", () => {
    expect(buildTiles(null).map((tile) => tile.value)).toEqual(["—", "—", "—", "—"])
  })

  it("fills the four tiles and puts the time unit beside its value", () => {
    const tiles = buildTiles(summary())
    expect(tiles.map((tile) => tile.value)).toEqual(["12", "3", "-8.3", "+$166.00"])
    expect(tiles[2].unitKey).toBe("ext.stats.unitHours")
    expect(tiles[2].legendKey).toBe("ext.stats.legendHours")
  })

  it("uses minutes under an hour, and no unit when nothing is saved", () => {
    expect(buildTiles(summary({ minutesSaved: 30 }))[2].unitKey).toBe("ext.stats.unitMinutes")
    expect(buildTiles(summary({ minutesSaved: 0 }))[2].unitKey).toBeUndefined()
  })

  it("flags an empty balance", () => {
    expect(buildTiles(summary({ creditsTotal: 0 }))[0].tone).toBe("danger")
    expect(buildTiles(summary())[0].tone).toBe("neutral")
  })
})