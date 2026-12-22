import { useSelectorLab } from "~hooks/use-selector-lab"
import { useTranslate } from "~hooks/use-translate"

export function SelectorLab() {
  const t = useTranslate()
  const lab = useSelectorLab()

  return (
    <section className="ets-dev__section">
      <h3>{t("ext.lab.title")}</h3>
      <p>{t("ext.lab.intro")}</p>
      <div className="ets-dev__buttons">
        <button type="button" className="ets-btn ets-btn--small" disabled={lab.busy} onClick={() => void lab.capture()}>
          {t("ext.lab.capture")}
        </button>
        <button type="button" className="ets-btn ets-btn--small" disabled={lab.busy} onClick={() => void lab.compare()}>
          {t("ext.lab.compare")}
        </button>
        <button type="button" className="ets-btn ets-btn--small" disabled={lab.busy} onClick={() => void lab.clear()}>
          {t("ext.lab.clear")}
        </button>
      </div>
      {lab.report.map((line, index) => (
        <div key={index}>{line}</div>
      ))}
      {lab.outline && (
        <>
          <div className="ets-dev__buttons">
            <button type="button" className="ets-btn ets-btn--small" onClick={() => void lab.copyOutline()}>
              {lab.copied ? t("ext.lab.copied") : t("ext.lab.copy")}
            </button>
          </div>
          <pre className="ets-code">{lab.outline}</pre>
        </>
      )}
    </section>
  )
}