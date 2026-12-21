import { create } from "zustand"

import type { WidgetActions, WidgetState } from "~types/widget"

const INITIAL: WidgetState = { phase: "init", error: null, result: null, seconds: 0, reasoningOpen: false }

export const useWidgetStore = create<WidgetState & WidgetActions>((set) => ({
  ...INITIAL,
  showInit: () => set(INITIAL),
  showIdle: () => set({ ...INITIAL, phase: "idle" }),
  showReady: () => set({ ...INITIAL, phase: "ready" }),
  showCountdown: (seconds) => set({ ...INITIAL, phase: "countdown", seconds }),
  showProgress: (phase) => set({ ...INITIAL, phase }),
  showVerdict: (result) => set({ ...INITIAL, phase: "verdict", result }),
  showError: (error) => set({ ...INITIAL, phase: "error", error }),
  toggleReasoning: () => set((state) => ({ reasoningOpen: !state.reasoningOpen })),
  closeReasoning: () => set({ reasoningOpen: false })
}))