import { describe, expect, it } from "vitest"

import { buildTiles } from "~lib/summary/build-tiles"
import { formatMoneySaved } from "~lib/summary/format-money-saved"
import { formatTimeSaved } from "~lib/summary/format-time-saved"
import type { AccountSummary } from "~types/summary"

describe("formatTimeSaved", () => {
  it("shows minutes under an hour and hours above, with a minus", () => {
    expect(formatTimeSaved(0)).toBe("0m")
    expect(formatTimeSaved(0.2)).toBe("0m")
    expect(formatTimeSaved(45.2)).toBe("-45m")
    expect(formatTimeSaved(59.6)).toBe("-1.0h")
    expect(formatTimeSaved(498)).toBe("-8.3h")
    expect(formatTimeSaved(2010)).toBe("-33.5h")
  })
})

describe("formatMoneySaved", () => {
  it("adds a plus and two decimals, and no plus for nothing saved", () => {
    expect(formatMoneySaved(166, "$")).toBe("+$166.00")
    expect(formatMoneySaved(12.5, "€")).toBe("+€12.50")
    expect(formatMoneySaved(0, "$")).toBe("$0.00")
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

  it("fills the four tiles", () => {
    expect(buildTiles(summary()).map((tile) => tile.value)).toEqual(["12", "3", "-8.3h", "+$166.00"])
  })

  it("flags an empty balance", () => {
    expect(buildTiles(summary({ creditsTotal: 0 }))[0].tone).toBe("danger")
    expect(buildTiles(summary())[0].tone).toBe("neutral")
  })
})