import type { CSSProperties } from "react"

import { useTranslate } from "~hooks/use-translate"
import { gaugeOffset } from "~lib/widget/gauge-offset"
import { scoreTone } from "~lib/widget/score-tone"

export function MatchGauge({ score }: { score: number }) {
  const t = useTranslate()
  const style = { "--ets-gauge-offset": gaugeOffset(score) } as CSSProperties
  return (
    <div
      className="ets-gauge"
      data-tone={scoreTone(score)}
      style={style}
      role="img"
      aria-label={`${t("ext.reasoning.match")} ${score}%`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ets-gauge__track" cx={50} cy={50} r={42} />
        <circle className="ets-gauge__value" cx={50} cy={50} r={42} />
      </svg>
      <div className="ets-gauge__label">
        <strong>{score}%</strong>
        <span>{t("ext.reasoning.match")}</span>
      </div>
    </div>
  )
}