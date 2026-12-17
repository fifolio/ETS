import { create } from "zustand"

import type { WidgetActions, WidgetState } from "~types/widget"

export const useWidgetStore = create<WidgetState & WidgetActions>((set) => ({
  phase: "init",
  busy: true,
  setPhase: (phase) => set({ phase }),
  setBusy: (busy) => set({ busy })
}))