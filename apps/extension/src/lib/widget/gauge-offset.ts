import { GAUGE_CIRCUMFERENCE } from "~constants/reasoning"

/** How much of the gauge ring stays empty for a score from 0 to 100. */
export function gaugeOffset(score: number): number {
  const safe = Number.isFinite(score) ? Math.min(100, Math.max(0, score)) : 0
  return Math.round(GAUGE_CIRCUMFERENCE * (1 - safe / 100) * 100) / 100
}