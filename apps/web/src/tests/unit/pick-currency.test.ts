import { describe, expect, it } from "vitest";

import { pickCurrency } from "@/lib/currency/pick-currency";
import type { CurrencyInfo } from "@/types/currency";

const list: CurrencyInfo[] = [
  { code: "usd", name: "US Dollar", symbol: "$", rate_from_usd: 1 },
  { code: "eur", name: "Euro", symbol: "€", rate_from_usd: 0.92 },
];

describe("pickCurrency", () => {
  it("finds the user's currency whatever the case of the code", () => {
    expect(pickCurrency("EUR", list)?.symbol).toBe("€");
  });

  it("gives null for USD, because prices are in USD already", () => {
    expect(pickCurrency("usd", list)).toBeNull();
  });

  it("gives null for a currency we don't have", () => {
    expect(pickCurrency("xyz", list)).toBeNull();
  });

  it("gives null when there is no currency or no list yet", () => {
    expect(pickCurrency(null, list)).toBeNull();
    expect(pickCurrency("eur", [])).toBeNull();
  });
});