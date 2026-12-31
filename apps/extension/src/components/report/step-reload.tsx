import { useTranslate } from "~hooks/use-translate"
import { useReportStore } from "~stores/report/report-store"

export function StepReload() {
  const t = useTranslate()
  const reloadPage = useReportStore((state) => state.reloadPage)

  return (
    <section className="ets-report__step">
      <h2 className="ets-report__title">{t("ext.report.step1.title")}</h2>
      <p className="ets-report__text">{t("ext.report.step1.text")}</p>
      <button type="button" className="ets-btn ets-btn--block" data-tone="blue" onClick={() => void reloadPage()}>
        {t("ext.report.step1.action")}
      </button>
    </section>
  )
}
