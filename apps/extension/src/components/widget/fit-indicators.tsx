import { FIT_LEVEL_KEYS, FIT_ROWS } from "~constants/reasoning"
import { useTranslate } from "~hooks/use-translate"
import type { FitAssessment } from "~types/evaluation"

export function FitIndicators({ fit }: { fit: FitAssessment }) {
  const t = useTranslate()
  return (
    <section className="ets-section">
      <h3>{t("ext.reasoning.fit")}</h3>
      <dl className="ets-fit">
        {FIT_ROWS.map(({ field, key }) => {
          const level = fit?.[field] ?? "unknown"
          return (
            <div key={field} className="ets-fit__item" data-level={level}>
              <dt>{t(key)}</dt>
              <dd>{t(FIT_LEVEL_KEYS[level])}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}