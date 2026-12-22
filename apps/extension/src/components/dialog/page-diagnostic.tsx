import { useState } from "react"

import { useCurrentJob } from "~hooks/use-current-job"
import { useTranslate } from "~hooks/use-translate"
import { findJobPage } from "~lib/jobs/find-job-page"
import { probeSelectors } from "~lib/jobs/probe-selectors"
import { waitForJobContent } from "~lib/jobs/wait-for-job-content"

export function PageDiagnostic() {
  const t = useTranslate()
  const job = useCurrentJob()
  const [report, setReport] = useState("")
  const [busy, setBusy] = useState(false)

  async function handleRead() {
    if (!job) {
      setReport(t("ext.dev.noJob"))
      return
    }
    setBusy(true)
    setReport("")
    const content = await waitForJobContent(job.board, {
      previousText: "",
      isCurrent: () => findJobPage(window.location.href, document)?.url === job.url
    })
    setReport(
      content
        ? JSON.stringify(
            {
              title: content.title,
              company: content.company,
              characters: content.text.length,
              matched: content.matched,
              start: content.text.slice(0, 300),
              end: content.text.slice(-300)
            },
            null,
            2
          )
        : `${t("ext.dev.noContent")}\n${JSON.stringify(probeSelectors(job.board), null, 2)}`
    )
    setBusy(false)
  }

   return (
    <section className="ets-dev__section">
      <pre className="ets-code">{JSON.stringify(job, null, 2)}</pre>
      <div className="ets-dev__buttons">
        <button type="button" className="ets-btn ets-btn--small" disabled={busy} onClick={() => void handleRead()}>
          {busy ? t("ext.dev.reading") : t("ext.dev.readPage")}
        </button>
      </div>
      {report && <pre className="ets-code">{report}</pre>}
    </section>
  )
}