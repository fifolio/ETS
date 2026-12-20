import { CLICKABLE_PHASES } from "~constants/evaluation"
import { useTranslate } from "~hooks/use-translate"
import { handleStatusClick } from "~lib/evaluation/handle-status-click"
import { messageForState } from "~lib/evaluation/message-for-state"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

export function StatusLine({ job }: { job: JobPageRef | null }) {
  const t = useTranslate()
  const phase = useWidgetStore((state) => state.phase)
  const error = useWidgetStore((state) => state.error)
  const result = useWidgetStore((state) => state.result)
  const seconds = useWidgetStore((state) => state.seconds)

  const message = messageForState({ phase, error, result, seconds })
  if (!message) return null

  return (
    <button
      type="button"
      disabled={!CLICKABLE_PHASES.has(phase)}
      title={result?.summary}
      onClick={() => handleStatusClick(job)}
      style={{
        position: "fixed", left: 72, bottom: 20, zIndex: 2147483647,
        padding: "8px 14px", borderRadius: 24, background: "#fff", border: "1px solid #ccc",
        cursor: CLICKABLE_PHASES.has(phase) ? "pointer" : "default"
      }}>
      {t(message.key, message.params)}
    </button>
  )
}