import { useTranslate } from "~hooks/use-translate"

export function MatchGauge({ score }: { score: number }) {
  const t = useTranslate()
  return (
    <label>
      {t("ext.reasoning.match")} <meter min={0} max={100} value={score} /> <strong>{score}%</strong>
    </label>
  )
}