import { useTranslate } from "~hooks/use-translate"
import type { EvaluationResult } from "~types/evaluation"

import { FitIndicators } from "./fit-indicators"
import { InsightList } from "./insight-list"
import { MatchGauge } from "./match-gauge"
import { RedFlags } from "./red-flags"
import { SkillChips } from "./skill-chips"

export function ReasoningBox({ result }: { result: EvaluationResult }) {
  const t = useTranslate()
  return (
    <section
      aria-label={t("ext.reasoning.title")}
      style={{
        position: "absolute", bottom: "calc(100% + 10px)", left: 0, width: 340,
        maxHeight: "min(60vh, 460px)", overflowY: "auto", boxSizing: "border-box",
        padding: 16, background: "#fff", border: "1px solid #ccc", borderRadius: 24
      }}>
      <MatchGauge score={result.score} />
      <p>{result.summary}</p>
      {result.already_evaluated && <p>{t("ext.reasoning.stored")}</p>}
      <FitIndicators fit={result.fit} />
      <SkillChips titleKey="ext.reasoning.skillsMatching" skills={result.matching_skills} />
      <SkillChips titleKey="ext.reasoning.skillsMissing" skills={result.missing_skills} />
      <InsightList titleKey="ext.reasoning.strengths" items={result.strengths} />
      <InsightList titleKey="ext.reasoning.gaps" items={result.gaps} />
      <RedFlags flags={result.red_flags} />
    </section>
  )
}