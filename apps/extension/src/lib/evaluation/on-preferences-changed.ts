import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

import { startForJob } from "./start-for-job"

/** The dialog saved a preference: refresh the widget's copy, and restart if the mode changed. */
export async function onPreferencesChanged(job: JobPageRef | null): Promise<void> {
  const before = usePreferencesStore.getState().autoEvaluate
  await usePreferencesStore.getState().load() // also updates the widget's theme and language
  if (usePreferencesStore.getState().autoEvaluate === before) return

  const phase = useWidgetStore.getState().phase
  if (phase === "analyzing" || phase === "evaluating") return // a credit is already being spent
  await startForJob(job)
}