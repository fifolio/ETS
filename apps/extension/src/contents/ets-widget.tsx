import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"

import { InitCircle } from "~components/widget/init-circle"
import { ReasoningBox } from "~components/widget/reasoning-box"
import { ReasoningCircle } from "~components/widget/reasoning-circle"
import { VerdictCircle } from "~components/widget/verdict-circle"
import { BUSY_PHASES } from "~constants/evaluation"
import { useCurrentJob } from "~hooks/use-current-job"
import { useEscapeKey } from "~hooks/use-escape-key"
import { useEvaluationFlow } from "~hooks/use-evaluation-flow"
import { getWidgetStyle } from "~lib/widget/get-widget-style"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"

export const config: PlasmoCSConfig = {
  matches: ["https://*.linkedin.com/*", "https://*.indeed.com/*", "https://*.glassdoor.com/*"]
}

export const getStyle: PlasmoGetStyle = getWidgetStyle

export default function EtsWidget() {
  const job = useCurrentJob()
  const phase = useWidgetStore((state) => state.phase)
  const result = useWidgetStore((state) => state.result)
  const reasoningOpen = useWidgetStore((state) => state.reasoningOpen)
  const closeReasoning = useWidgetStore((state) => state.closeReasoning)
  const theme = usePreferencesStore((state) => state.theme)

  useEvaluationFlow(job)
  useEscapeKey(reasoningOpen, closeReasoning)

  return (
    <div className="ets-root" data-theme={theme}>
      {reasoningOpen && result && <ReasoningBox result={result} />}
      <InitCircle busy={BUSY_PHASES.has(phase)} />
      <VerdictCircle job={job} />
      <ReasoningCircle />
    </div>
  )
}