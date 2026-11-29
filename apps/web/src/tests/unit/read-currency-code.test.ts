import { describe, expect, it } from "vitest";

import { readCurrencyCode } from "@/lib/currency/read-currency-code";

describe("readCurrencyCode", () => {
  it("reads the currency from the user's preferences, in lower case", () => {
    expect(readCurrencyCode({ prefs: { currency: " TND " } })).toBe("tnd");
  });

  it("gives null when the user has no currency", () => {
    expect(readCurrencyCode({ prefs: {} })).toBeNull();
    expect(readCurrencyCode({ prefs: null })).toBeNull();
  });

  it("gives null when there is no user", () => {
    expect(readCurrencyCode(null)).toBeNull();
    expect(readCurrencyCode(undefined)).toBeNull();
  });

  it("gives null when the stored value isn't text", () => {
    expect(readCurrencyCode({ prefs: { currency: 5 } })).toBeNull();
    expect(readCurrencyCode({ prefs: { currency: "  " } })).toBeNull();
  });
});