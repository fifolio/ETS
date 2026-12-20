import { useWidgetStore } from "~stores/widget/widget-store"

import { cancelRun } from "./run-token"

export function cancelCountdown(): void {
  cancelRun()
  useWidgetStore.getState().showReady()
}