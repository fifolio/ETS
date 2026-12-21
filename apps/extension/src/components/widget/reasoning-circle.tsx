import { useTranslate } from "~hooks/use-translate"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"

export function ReasoningCircle() {
  const t = useTranslate()
  const direction = usePreferencesStore((state) => state.direction)
  const phase = useWidgetStore((state) => state.phase)
  const open = useWidgetStore((state) => state.reasoningOpen)
  const toggle = useWidgetStore((state) => state.toggleReasoning)

  if (phase !== "verdict") return null

  return (
    <button type="button" className="ets-pill ets-pill--ghost" dir={direction} aria-expanded={open} onClick={toggle}>
      <span className="ets-pill__text">{t("ext.reasoning.button")}</span>
    </button>
  )
}