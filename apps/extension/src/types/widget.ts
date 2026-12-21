import type { EvaluationErrorCode, EvaluationResult } from "./evaluation"

export type ProgressPhase = "collecting" | "analyzing" | "evaluating"
export type PillTone = "neutral" | "busy" | "apply" | "pass" | "attention" | "error"
export type ScoreTone = "good" | "warn" | "bad"

export type EvaluationPhase =
  | "init" // loading
  | "idle" // not a job page
  | "ready" // manual mode, waiting for a click
  | "countdown" // automatic mode, about to evaluate
  | "verdict"
  | "error"
  | ProgressPhase

export interface WidgetState {
  phase: EvaluationPhase
  error: EvaluationErrorCode | null
  result: EvaluationResult | null
  seconds: number
}

export interface WidgetActions {
  showInit: () => void
  showIdle: () => void
  showReady: () => void
  showCountdown: (seconds: number) => void
  showProgress: (phase: ProgressPhase) => void
  showVerdict: (result: EvaluationResult) => void
  showError: (error: EvaluationErrorCode) => void
}

export interface WidgetState {
  phase: EvaluationPhase
  error: EvaluationErrorCode | null
  result: EvaluationResult | null
  seconds: number
  reasoningOpen: boolean
}

export interface WidgetActions {
  showInit: () => void
  showIdle: () => void
  showReady: () => void
  showCountdown: (seconds: number) => void
  showProgress: (phase: ProgressPhase) => void
  showVerdict: (result: EvaluationResult) => void
  showError: (error: EvaluationErrorCode) => void
  toggleReasoning: () => void
  closeReasoning: () => void
}