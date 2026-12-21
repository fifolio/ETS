import { useTranslate } from "~hooks/use-translate"
import type { MessageKey } from "~types/i18n"

interface Props {
  titleKey: MessageKey
  skills: string[]
}

export function SkillChips({ titleKey, skills }: Props) {
  const t = useTranslate()
  if (skills.length === 0) return null
  return (
    <section>
      <h3>{t(titleKey)}</h3>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: 6, listStyle: "none", padding: 0, margin: 0 }}>
        {skills.map((skill) => (
          <li key={skill} style={{ border: "1px solid #ccc", borderRadius: 12, padding: "2px 10px" }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}