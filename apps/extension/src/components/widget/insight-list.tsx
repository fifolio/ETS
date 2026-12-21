import { useTranslate } from "~hooks/use-translate"
import type { Insight } from "~types/evaluation"
import type { MessageKey } from "~types/i18n"

interface Props {
  titleKey: MessageKey
  items: Insight[]
}

export function InsightList({ titleKey, items }: Props) {
  const t = useTranslate()
  if (items.length === 0) return null
  return (
    <section>
      <h3>{t(titleKey)}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong> {item.detail}
          </li>
        ))}
      </ul>
    </section>
  )
}