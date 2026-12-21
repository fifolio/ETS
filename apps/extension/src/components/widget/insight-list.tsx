import { useTranslate } from "~hooks/use-translate"
import type { Insight } from "~types/evaluation"
import type { MessageKey } from "~types/i18n"

interface Props {
  titleKey: MessageKey
  items: Insight[]
  tone: "good" | "warn"
}

export function InsightList({ titleKey, items, tone }: Props) {
  const t = useTranslate()
  if (items.length === 0) return null
  return (
    <section className="ets-section">
      <h3>{t(titleKey)}</h3>
      <ul className="ets-insights" data-tone={tone}>
        {items.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}