import { FIT_LEVEL_KEYS, FIT_ROWS } from "~constants/reasoning"
import { useTranslate } from "~hooks/use-translate"
import type { FitAssessment } from "~types/evaluation"

export function FitIndicators({ fit }: { fit: FitAssessment }) {
  const t = useTranslate()
  return (
    <section>
      <h3>{t("ext.reasoning.fit")}</h3>
      <dl>
        {FIT_ROWS.map(({ field, key }) => {
          const level = fit?.[field] ?? "unknown"
          return (
            <div key={field}>
              <dt>{t(key)}</dt>
              <dd data-level={level}>{t(FIT_LEVEL_KEYS[level])}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}