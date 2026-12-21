import type { PlasmoCSConfig } from "plasmo"

import { InitCircle } from "~components/widget/init-circle"
import { ReasoningBox } from "~components/widget/reasoning-box"
import { ReasoningCircle } from "~components/widget/reasoning-circle"
import { VerdictCircle } from "~components/widget/verdict-circle"
import { BUSY_PHASES } from "~constants/evaluation"
import { useCurrentJob } from "~hooks/use-current-job"
import { useEscapeKey } from "~hooks/use-escape-key"
import { useEvaluationFlow } from "~hooks/use-evaluation-flow"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"

export const config: PlasmoCSConfig = {
  matches: ["https://*.linkedin.com/*", "https://*.indeed.com/*", "https://*.glassdoor.com/*"]
}

export default function EtsWidget() {
  const job = useCurrentJob()
  const phase = useWidgetStore((state) => state.phase)
  const result = useWidgetStore((state) => state.result)
  const reasoningOpen = useWidgetStore((state) => state.reasoningOpen)
  const closeReasoning = useWidgetStore((state) => state.closeReasoning)
  const direction = usePreferencesStore((state) => state.direction)

  useEvaluationFlow(job)
  useEscapeKey(reasoningOpen, closeReasoning)

  return (
    <div
      dir={direction}
      style={{
        position: "fixed", left: 16, bottom: 16, zIndex: 2147483647,
        display: "flex", alignItems: "center", gap: 8
      }}>
      {reasoningOpen && result && <ReasoningBox result={result} />}
      <InitCircle busy={BUSY_PHASES.has(phase)} />
      <VerdictCircle job={job} />
      <ReasoningCircle />
    </div>
  )
}