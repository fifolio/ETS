import type { EvaluationErrorCode } from "~types/evaluation"
import type { MessageKey, MessageParams } from "~types/i18n"
import type { EvaluationPhase, WidgetState } from "~types/widget"

const PHASE_KEYS: Partial<Record<EvaluationPhase, MessageKey>> = {
  idle: "ext.verdict.notJob",
  ready: "ext.verdict.clickToEvaluate",
  collecting: "ext.verdict.collecting",
  analyzing: "ext.verdict.analyzing",
  evaluating: "ext.verdict.evaluating"
}

const ERROR_KEYS: Record<EvaluationErrorCode, MessageKey> = {
  "logged-out": "ext.verdict.loggedOut",
  "out-of-credits": "ext.verdict.outOfCredits",
  "board-not-in-plan": "ext.verdict.boardNotInPlanPrefix",
  "setup-unfinished": "ext.verdict.setupUnfinished",
  "cannot-read": "ext.verdict.cannotRead",
  "reload-needed": "ext.verdict.reloadNeeded",
  unreachable: "ext.verdict.unreachable",
  failed: "ext.verdict.error"
}

export interface StatusMessage {
  key: MessageKey
  params?: MessageParams
}

/** What the verdict circle says, or null when it says nothing. */
export function messageForState(state: Pick<WidgetState, "phase" | "error" | "result" | "seconds">): StatusMessage | null {
  switch (state.phase) {
    case "countdown":
      return { key: "ext.verdict.countdown", params: { seconds: state.seconds } }
    case "verdict":
      return { key: state.result?.verdict === "smash" ? "ext.verdict.apply" : "ext.verdict.pass" }
    case "error":
      return { key: ERROR_KEYS[state.error ?? "failed"] }
    default: {
      const key = PHASE_KEYS[state.phase]
      return key ? { key } : null
    }
  }
}