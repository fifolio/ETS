const HAS_LETTER = /\p{L}/u

/** "+$166.00", but "+DT 247.68": a symbol made of letters needs a space. */
export function formatMoneySaved(amount: number, symbol: string): string {
  const positive = Number.isFinite(amount) && amount > 0
  const separator = HAS_LETTER.test(symbol) ? " " : ""
  return `${positive ? "+" : ""}${symbol}${separator}${(positive ? amount : 0).toFixed(2)}`
}