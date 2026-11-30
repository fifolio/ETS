import type { TimeSavedConfig } from "@/types/time-saved";

/** Credits are evaluations, and every evaluation saves the average reading time. Whole minutes. */
export function calculateMinutesSaved(credits: number, config: TimeSavedConfig): number {
  if (credits <= 0 || config.credits_per_evaluation <= 0) {
    return 0;
  }
  return Math.round((credits / config.credits_per_evaluation) * config.minutes_per_evaluation);
}