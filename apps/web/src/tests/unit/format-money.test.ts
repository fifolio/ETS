import { describe, expect, it } from "vitest";

import { formatMoney } from "@/lib/currency/format-money";

describe("formatMoney", () => {
  it("puts a one-character symbol right in front of the number", () => {
    expect(formatMoney(19.5, "€", 2)).toBe("€19.50");
  });

  it("separates a longer symbol with a space", () => {
    expect(formatMoney(21.7, "TND", 2)).toBe("TND 21.70");
  });

  it("groups thousands and honours zero decimals", () => {
    expect(formatMoney(1050, "¥", 0)).toBe("¥1,050");
  });

  it("rounds to the given decimals", () => {
    expect(formatMoney(3.14159, "$", 2)).toBe("$3.14");
  });
});