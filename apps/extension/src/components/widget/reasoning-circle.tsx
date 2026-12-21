import { useTranslate } from "~hooks/use-translate"
import { useWidgetStore } from "~stores/widget/widget-store"

export function ReasoningCircle() {
  const t = useTranslate()
  const phase = useWidgetStore((state) => state.phase)
  const open = useWidgetStore((state) => state.reasoningOpen)
  const toggle = useWidgetStore((state) => state.toggleReasoning)

  if (phase !== "verdict") return null

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={toggle}
      style={{ padding: "8px 14px", borderRadius: 24, background: "#fff", border: "1px solid #ccc", cursor: "pointer" }}>
      {t("ext.reasoning.button")}
    </button>
  )
}