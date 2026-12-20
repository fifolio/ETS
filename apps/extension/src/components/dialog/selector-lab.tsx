import { useSelectorLab } from "~hooks/use-selector-lab"
import { useTranslate } from "~hooks/use-translate"

export function SelectorLab() {
  const t = useTranslate()
  const lab = useSelectorLab()

  return (
    <section>
      <h2>{t("ext.lab.title")}</h2>
      <p>{t("ext.lab.intro")}</p>
      <button type="button" disabled={lab.busy} onClick={() => void lab.capture()}>
        {t("ext.lab.capture")}
      </button>
      <button type="button" disabled={lab.busy} onClick={() => void lab.compare()}>
        {t("ext.lab.compare")}
      </button>
      <button type="button" disabled={lab.busy} onClick={() => void lab.clear()}>
        {t("ext.lab.clear")}
      </button>
      {lab.report.map((line, index) => (
        <div key={index}>{line}</div>
      ))}
      {lab.outline && (
        <>
          <button type="button" onClick={() => void lab.copyOutline()}>
            {lab.copied ? t("ext.lab.copied") : t("ext.lab.copy")}
          </button>
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: 280, overflow: "auto" }}>
            {lab.outline}
          </pre>
        </>
      )}
    </section>
  )
}