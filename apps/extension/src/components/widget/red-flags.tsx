import { useTranslate } from "~hooks/use-translate"

export function RedFlags({ flags }: { flags: string[] }) {
  const t = useTranslate()
  return (
    <section>
      <h3>{t("ext.reasoning.redFlags")}</h3>
      {flags.length === 0 ? (
        <p>{t("ext.reasoning.noRedFlags")}</p>
      ) : (
        <ul>
          {flags.map((flag) => (
            <li key={flag}>{flag}</li>
          ))}
        </ul>
      )}
    </section>
  )
}