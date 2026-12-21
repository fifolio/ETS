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