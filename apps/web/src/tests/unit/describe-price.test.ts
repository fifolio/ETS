import { describe, expect, it } from "vitest";

import { describePrice } from "@/lib/currency/describe-price";
import type { CurrencyInfo } from "@/types/currency";
import { renderEnglishMessage } from "./helpers/translation";

const usd: CurrencyInfo = { code: "usd", name: "US Dollar", symbol: "$", rate_from_usd: 1 };
const tnd: CurrencyInfo = { code: "tnd", name: "Tunisian Dinar", symbol: "TND", rate_from_usd: 3.1 };
const jpy: CurrencyInfo = { code: "jpy", name: "Yen", symbol: "¥", rate_from_usd: 150 };

describe("describePrice", () => {
  function displayPrice(amount: number, currency: CurrencyInfo | null) {
    const parts = describePrice(amount, currency);
    return {
      main: renderEnglishMessage(parts.main),
      note: parts.note ? renderEnglishMessage(parts.note) : "",
    };
  }

  it("says free for a price of zero, whatever the currency", () => {
    expect(displayPrice(0, tnd)).toEqual({ main: "Free", note: "" });
  });

  it("shows a USD price exactly, with two decimals", () => {
    expect(displayPrice(7, usd)).toEqual({ main: "$7.00", note: "" });
  });

  it("shows USD when the user's currency isn't known yet", () => {
    expect(displayPrice(5.25, null)).toEqual({ main: "$5.25", note: "" });
  });

  it("shows the estimate in the user's currency and the real USD charge", () => {
    expect(displayPrice(7, tnd)).toEqual({ main: "about TND 21.70", note: "charged $7.00 USD" });
  });

  it("uses the decimals of the currency", () => {
    expect(renderEnglishMessage(describePrice(7, jpy).main)).toBe("about ¥1,050");
  });

  it("falls back to USD when the rate is missing or invalid", () => {
    expect(displayPrice(7, { ...tnd, rate_from_usd: 0 })).toEqual({ main: "$7.00", note: "" });
    expect(describePrice(7, { ...tnd, rate_from_usd: Number.NaN }).note).toBeNull();
  });
});