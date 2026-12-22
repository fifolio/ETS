import { create } from "zustand"

import { sendToBackground } from "~lib/messaging/send-to-background"
import type { AccountSummary, SummaryStoreActions, SummaryStoreState } from "~types/summary"

let latestLoad = 0

export const useSummaryStore = create<SummaryStoreState & SummaryStoreActions>((set) => ({
  status: "idle",
  summary: null,

  load: async () => {
    const id = ++latestLoad
    set({ status: "loading" })
    const response = await sendToBackground<AccountSummary>({ type: "load-summary" })
    if (id !== latestLoad) return // cleared or reloaded in the meantime
    if (response.ok === true) set({ status: "ready", summary: response.data })
    else set({ status: "failed" })
  },

  clear: () => {
    latestLoad++
    set({ status: "idle", summary: null })
  }
}))