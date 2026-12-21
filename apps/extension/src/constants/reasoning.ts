import type { FitAssessment, FitLevel } from "~types/evaluation"
import type { MessageKey } from "~types/i18n"

export const FIT_ROWS: { field: keyof FitAssessment; key: MessageKey }[] = [
  { field: "seniority", key: "ext.reasoning.fit.seniority" },
  { field: "location", key: "ext.reasoning.fit.location" },
  { field: "work_arrangement", key: "ext.reasoning.fit.workArrangement" },
  { field: "employment_type", key: "ext.reasoning.fit.employmentType" }
]

export const FIT_LEVEL_KEYS: Record<FitLevel, MessageKey> = {
  good: "ext.reasoning.level.good",
  partial: "ext.reasoning.level.partial",
  poor: "ext.reasoning.level.poor",
  unknown: "ext.reasoning.level.unknown"
}

/** 2π × 42: the radius of the gauge circle in match-gauge.tsx (also in box.css). */
export const GAUGE_CIRCUMFERENCE = 263.9
/** The API's apply threshold (SMASH_MIN_SCORE). */
export const GOOD_SCORE_MIN = 75
export const WARN_SCORE_MIN = 40