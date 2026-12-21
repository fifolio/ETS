import { CLICKABLE_PHASES } from "~constants/evaluation"
import { useTranslate } from "~hooks/use-translate"
import { handleStatusClick } from "~lib/evaluation/handle-status-click"
import { messageForState } from "~lib/evaluation/message-for-state"
import { toneForState } from "~lib/widget/tone-for-state"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"
import type { JobPageRef } from "~types/job"

export function VerdictCircle({ job }: { job: JobPageRef | null }) {
  const t = useTranslate()
  const direction = usePreferencesStore((state) => state.direction)
  const phase = useWidgetStore((state) => state.phase)
  const error = useWidgetStore((state) => state.error)
  const result = useWidgetStore((state) => state.result)
  const seconds = useWidgetStore((state) => state.seconds)

  const message = messageForState({ phase, error, result, seconds })
  if (!message) return null
  const boardNotInPlan = phase === "error" && error === "board-not-in-plan"

  return (
    <button
      type="button"
      className="ets-pill"
      dir={direction}
      data-tone={toneForState({ phase, error, result })}
      data-phase={phase}
      disabled={!CLICKABLE_PHASES.has(phase)}
      title={result?.summary}
      onClick={() => handleStatusClick(job)}>
      <span key={message.key} className="ets-pill__text">
        {boardNotInPlan ? (
          <>
            <span className="ets-pill__board-not-in-plan">{t("ext.verdict.boardNotInPlanPrefix")}</span>{" "}
            <span className="ets-pill__link">{t("ext.verdict.boardNotInPlanLink")}</span>
          </>
        ) : (
          t(message.key, message.params)
        )}
      </span>
    </button>
  )
}