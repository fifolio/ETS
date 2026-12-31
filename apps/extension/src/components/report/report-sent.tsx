import { HELP_PATH } from "~constants/web-paths"
import { useTranslate } from "~hooks/use-translate"
import { openWebPage } from "~lib/web/open-web-page"
import { useReportStore } from "~stores/report/report-store"

export function ReportSent() {
  const t = useTranslate()
  const reference = useReportStore((state) => state.progress?.reference ?? "")

  return (
    <section className="ets-report__step">
      <h2 className="ets-report__title">{t("ext.report.sent.title")}</h2>
      <p className="ets-report__text">{t("ext.report.sent.text")}</p>
      <p className="ets-report__code" dir="ltr">
        {reference}
      </p>
      <button type="button" className="ets-btn ets-btn--block" data-tone="blue" onClick={() => openWebPage(HELP_PATH)}>
        {t("ext.report.sent.action")}
      </button>
    </section>
  )
}
