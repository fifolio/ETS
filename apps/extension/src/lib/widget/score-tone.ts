import { GOOD_SCORE_MIN, WARN_SCORE_MIN } from "~constants/reasoning"
import type { ScoreTone } from "~types/widget"

export function scoreTone(score: number): ScoreTone {
  if (score >= GOOD_SCORE_MIN) return "good"
  return score >= WARN_SCORE_MIN ? "warn" : "bad"
}