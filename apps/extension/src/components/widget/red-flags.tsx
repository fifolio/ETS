import { useTranslate } from "~hooks/use-translate"

export function RedFlags({ flags }: { flags: string[] }) {
  const t = useTranslate()
  return (
    <section className="ets-section ets-flags">
      <h3>{t("ext.reasoning.redFlags")}</h3>
      {flags.length === 0 ? (
        <p className="ets-flags__none">{t("ext.reasoning.noRedFlags")}</p>
      ) : (
        <ul className="ets-flags__list">
          {flags.map((flag) => (
            <li key={flag}>{flag}</li>
          ))}
        </ul>
      )}
    </section>
  )
}