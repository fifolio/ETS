import { create } from "zustand"

import { currentStep } from "~lib/report/current-step"
import { emptyProgress } from "~lib/report/empty-progress"
import { jobKey } from "~lib/report/job-key"
import { readProgress } from "~lib/report/read-progress"
import { readReportContext } from "~lib/report/read-report-context"
import { reportErrorKey } from "~lib/report/report-error-key"
import { saveProgress } from "~lib/report/save-progress"
import { sendToBackground } from "~lib/messaging/send-to-background"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import type { PageReportReceipt, ReportActions, ReportContext, ReportState } from "~types/report"

const keyOf = (context: ReportContext) => jobKey(context.boardId, context.jobId)

export const useReportStore = create<ReportState & ReportActions>((set, get) => ({
  open: false,
  context: null,
  progress: null,
  sending: false,
  errorKey: null,

  show: async () => {
    const context = await readReportContext()
    if (!context) return
    await usePreferencesStore.getState().load() // this script may not have the language yet
    const progress = (await readProgress(keyOf(context))) ?? emptyProgress(Date.now())
    set({ open: true, context, progress, sending: false, errorKey: null })
  },

  close: () => set({ open: false }),

  reloadPage: async () => {
    const { context, progress } = get()
    if (!context || !progress || currentStep(progress) !== "reload") return
    await saveProgress(keyOf(context), { reloaded: true })
    window.location.reload()
  },

  waitForOtherJob: async () => {
    const { context, progress } = get()
    if (!context || !progress || currentStep(progress) !== "switch") return
    await saveProgress(keyOf(context), { switchState: "waiting" })
    set({ open: false })
  },

  send: async () => {
    const { context, progress, sending } = get()
    if (!context || !progress || sending || currentStep(progress) !== "send") return
    set({ sending: true, errorKey: null })
    const response = await sendToBackground<PageReportReceipt>({
      type: "send-page-report",
      boardId: context.boardId,
      pageUrl: context.pageUrl,
      error: context.error,
      reloaded: progress.reloaded,
      openedAnotherJob: progress.switchState === "away"
    })
    if (response.ok === true) {
      const saved = await saveProgress(keyOf(context), { reference: response.data.reference })
      set({ sending: false, progress: saved })
    } else {
      set({ sending: false, errorKey: reportErrorKey(response.error) })
    }
  }
}))
