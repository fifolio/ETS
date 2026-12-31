import { useTranslate } from "~hooks/use-translate"
import { useReportStore } from "~stores/report/report-store"

export function StepSwitch() {
  const t = useTranslate()
  const waiting = useReportStore((state) => state.progress?.switchState === "waiting")
  const waitForOtherJob = useReportStore((state) => state.waitForOtherJob)

  return (
    <section className="ets-report__step">
      <h2 className="ets-report__title">{t("ext.report.step2.title")}</h2>
      <p className="ets-report__text">{t("ext.report.step2.text")}</p>
      {waiting && <p className="ets-report__hint">{t("ext.report.step2.waiting")}</p>}
      <button type="button" className="ets-btn ets-btn--block" data-tone="yellow" onClick={() => void waitForOtherJob()}>
        {t("ext.report.step2.action")}
      </button>
    </section>
  )
}
