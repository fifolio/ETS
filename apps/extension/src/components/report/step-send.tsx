import { useTranslate } from "~hooks/use-translate"
import { useReportStore } from "~stores/report/report-store"

export function StepSend() {
  const t = useTranslate()
  const sending = useReportStore((state) => state.sending)
  const errorKey = useReportStore((state) => state.errorKey)
  const send = useReportStore((state) => state.send)

  return (
    <section className="ets-report__step">
      <h2 className="ets-report__title">{t("ext.report.step3.title")}</h2>
      <p className="ets-report__text">{t("ext.report.step3.text")}</p>
      <p className="ets-report__privacy" role="note">
        {t("ext.report.step3.privacy")}
      </p>
      {errorKey && (
        <p className="ets-alert ets-alert--warn" role="alert">
          {t(errorKey)}
        </p>
      )}
      <button type="button" className="ets-btn ets-btn--block" data-tone="red" disabled={sending} onClick={() => void send()}>
        {sending ? t("ext.report.step3.sending") : t("ext.report.step3.action")}
      </button>
    </section>
  )
}
