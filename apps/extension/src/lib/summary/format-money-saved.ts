export function formatMoneySaved(amount: number, symbol: string): string {
  if (!Number.isFinite(amount) || amount <= 0) return `${symbol}0.00`
  return `+${symbol}${amount.toFixed(2)}`
}