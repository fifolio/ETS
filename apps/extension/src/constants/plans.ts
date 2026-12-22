import type { MessageKey } from "~types/i18n"

/** The API's plan id → the plan's name. */
export const PLAN_KEYS: Record<string, MessageKey> = {
  students: "ext.plan.students",
  careershift: "ext.plan.careershift",
  urgent: "ext.plan.urgent"
}