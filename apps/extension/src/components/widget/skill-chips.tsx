import { useTranslate } from "~hooks/use-translate"
import type { MessageKey } from "~types/i18n"

interface Props {
  titleKey: MessageKey
  skills: string[]
  tone: "good" | "bad"
}

export function SkillChips({ titleKey, skills, tone }: Props) {
  const t = useTranslate()
  if (skills.length === 0) return null
  return (
    <section className="ets-section">
      <h3>{t(titleKey)}</h3>
      <ul className="ets-chips" data-tone={tone}>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}