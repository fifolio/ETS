import { useTranslate } from "~hooks/use-translate"
import type { StatTileData } from "~types/summary"

export function StatTile({ labelKey, value, unitKey, tone }: StatTileData) {
  const t = useTranslate()
  return (
    <div className="ets-stat" data-tone={tone}>
      <span className="ets-stat__label">{t(labelKey)}</span>
      <strong className="ets-stat__value" dir="ltr">
        {value}
        {unitKey && <span className="ets-stat__unit">{t(unitKey)}</span>}
      </strong>
    </div>
  )
}