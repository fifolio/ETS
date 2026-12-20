import { describe, expect, it } from "vitest"

import { toExtensionPreferences } from "~lib/preferences/to-extension-preferences"
import type { PreferencesDto } from "~types/preferences"

const BASE: PreferencesDto = {
  theme: "dark",
  language: "en",
  effective_language: "en",
  direction: "ltr",
  currency: "usd",
  currency_symbol: "$",
  auto_evaluate: true
}

describe("toExtensionPreferences", () => {
  it("turns automatic mode on only for the boolean true", () => {
    expect(toExtensionPreferences(BASE).autoEvaluate).toBe(true)
    for (const value of ["true", 1, null, undefined]) {
      const dto = { ...BASE, auto_evaluate: value as unknown as boolean }
      expect(toExtensionPreferences(dto).autoEvaluate).toBe(false)
    }
  })

  it("falls back to English for a language without a file", () => {
    expect(toExtensionPreferences({ ...BASE, effective_language: "xx" }).language).toBe("en")
  })

  it("falls back to the light theme for an unknown value", () => {
    expect(toExtensionPreferences({ ...BASE, theme: "blue" }).theme).toBe("light")
  })
})