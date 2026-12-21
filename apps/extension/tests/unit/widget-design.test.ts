import { describe, expect, it } from "vitest"

import { gaugeOffset } from "~lib/widget/gauge-offset"
import { scoreTone } from "~lib/widget/score-tone"
import { toneForState } from "~lib/widget/tone-for-state"
import type { EvaluationResult } from "~types/evaluation"

const result = (verdict: "smash" | "pass") => ({ verdict }) as EvaluationResult

describe("gaugeOffset", () => {
  it("leaves the ring empty at 0, full at 100, and half at 50", () => {
    expect(gaugeOffset(0)).toBe(263.9)
    expect(gaugeOffset(100)).toBe(0)
    expect(gaugeOffset(50)).toBe(131.95)
  })

  it("stays inside the ring for odd scores", () => {
    expect(gaugeOffset(150)).toBe(0)
    expect(gaugeOffset(-5)).toBe(263.9)
    expect(gaugeOffset(Number.NaN)).toBe(263.9)
  })
})

describe("scoreTone", () => {
  it("is good from the Smash threshold, warn from 40, bad below", () => {
    expect(scoreTone(75)).toBe("good")
    expect(scoreTone(74)).toBe("warn")
    expect(scoreTone(40)).toBe("warn")
    expect(scoreTone(39)).toBe("bad")
  })
})

describe("toneForState", () => {
  it("colours the verdict", () => {
    expect(toneForState({ phase: "verdict", error: null, result: result("smash") })).toBe("apply")
    expect(toneForState({ phase: "verdict", error: null, result: result("pass") })).toBe("pass")
  })

  it("shows fixable errors in amber and failures in red", () => {
    expect(toneForState({ phase: "error", error: "out-of-credits", result: null })).toBe("attention")
    expect(toneForState({ phase: "error", error: "logged-out", result: null })).toBe("attention")
    expect(toneForState({ phase: "error", error: "failed", result: null })).toBe("error")
  })

  it("marks waiting phases as busy and the rest as neutral", () => {
    expect(toneForState({ phase: "analyzing", error: null, result: null })).toBe("busy")
    expect(toneForState({ phase: "countdown", error: null, result: null })).toBe("busy")
    expect(toneForState({ phase: "ready", error: null, result: null })).toBe("neutral")
    expect(toneForState({ phase: "idle", error: null, result: null })).toBe("neutral")
  })
})