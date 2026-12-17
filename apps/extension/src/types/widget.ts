export type EvaluationPhase =
  | "init" | "ready" | "collecting" | "analyzing" | "evaluating" | "verdict" | "error"

export interface WidgetState {
  phase: EvaluationPhase
  /** True while the Init Circle's border light should run. */
  busy: boolean
}

export interface WidgetActions {
  setPhase: (phase: EvaluationPhase) => void
  setBusy: (busy: boolean) => void
}