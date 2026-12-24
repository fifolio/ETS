import { useTranslate } from "~hooks/use-translate"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import type { EvaluationResult } from "~types/evaluation"

import { FitIndicators } from "./fit-indicators"
import { InsightList } from "./insight-list"
import { MatchGauge } from "./match-gauge"
import { RedFlags } from "./red-flags"
import { SkillChips } from "./skill-chips"

export function ReasoningBox({ result }: { result: EvaluationResult }) {
  const t = useTranslate()
  const direction = usePreferencesStore((state) => state.direction)
  return (
    <section className="ets-box" dir={direction} aria-label={t("ext.reasoning.title")}>
      <div className="ets-box__content">
        {result.already_evaluated && <p className="ets-note">{t("ext.reasoning.stored")}</p>}
        <div className="ets-box__top">
          <MatchGauge score={result.score} />
          <p className="ets-box__summary">{result.summary}</p>
        </div>
        <FitIndicators fit={result.fit} />
        <SkillChips titleKey="ext.reasoning.skillsMatching" skills={result.matching_skills} tone="good" />
        <SkillChips titleKey="ext.reasoning.skillsMissing" skills={result.missing_skills} tone="bad" />
        <InsightList titleKey="ext.reasoning.strengths" items={result.strengths} tone="good" />
        <InsightList titleKey="ext.reasoning.gaps" items={result.gaps} tone="warn" />
        <RedFlags flags={result.red_flags} />
      </div>
    </section>
  )
}