import { describe, expect, it } from "vitest";

import { getCurrencyDigits } from "@/lib/currency/get-currency-digits";

describe("getCurrencyDigits", () => {
  it("uses two decimals for the dollar and the euro", () => {
    expect(getCurrencyDigits("usd")).toBe(2);
    expect(getCurrencyDigits("EUR")).toBe(2);
  });

  it("uses none for the yen", () => {
    expect(getCurrencyDigits("jpy")).toBe(0);
  });

  it("shows at most two decimals even for currencies that officially use three", () => {
    expect(getCurrencyDigits("tnd")).toBe(2);
  });

  it("falls back to two decimals for a code that isn't one", () => {
    expect(getCurrencyDigits("not-a-code")).toBe(2);
  });
});