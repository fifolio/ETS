/** How many decimals a currency uses, at most 2 (the converted figure is only approximate). */
export function getCurrencyDigits(code: string): number {
  try {
    const digits = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code.toUpperCase(),
    }).resolvedOptions().maximumFractionDigits;
    return Math.min(2, digits ?? 2);
  } catch {
    return 2;
  }
}