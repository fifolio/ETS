import { ATTENTION_ERRORS } from "~constants/evaluation"
import type { PillTone, WidgetState } from "~types/widget"

export function toneForState(state: Pick<WidgetState, "phase" | "error" | "result">): PillTone {
  switch (state.phase) {
    case "verdict":
      return state.result?.verdict === "smash" ? "apply" : "pass"
    case "error":
      return state.error && ATTENTION_ERRORS.has(state.error) ? "attention" : "error"
    case "countdown":
    case "collecting":
    case "analyzing":
    case "evaluating":
      return "busy"
    default:
      return "neutral"
  }
}