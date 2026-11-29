/** "€19.50" for a one-character symbol, "TND 21.70" for a longer one. */
export function formatMoney(amount: number, symbol: string, digits: number): string {
  const number = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
  return symbol.length > 1 ? `${symbol} ${number}` : `${symbol}${number}`;
}