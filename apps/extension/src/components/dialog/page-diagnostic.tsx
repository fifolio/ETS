import { useRef, useState } from "react"

import { READ_COMPARISON_KEYS } from "~constants/read-comparison"
import { useCurrentJob } from "~hooks/use-current-job"
import { useTranslate } from "~hooks/use-translate"
import { compareReads } from "~lib/jobs/compare-reads"
import { findBoard } from "~lib/jobs/detect-board"
import { findJobPage } from "~lib/jobs/find-job-page"
import { fingerprintText } from "~lib/jobs/fingerprint-text"
import { probeSelectors } from "~lib/jobs/probe-selectors"
import { waitForJobContent } from "~lib/jobs/wait-for-job-content"
import type { ReadSnapshot } from "~types/job"

export function PageDiagnostic() {
  const t = useTranslate()
  const job = useCurrentJob()
  const [report, setReport] = useState("")
  const [busy, setBusy] = useState(false)
  const previous = useRef<ReadSnapshot | null>(null)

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
    if (content) {
      const snapshot: ReadSnapshot = {
        href: window.location.href,
        fingerprint: fingerprintText(content.text)
      }
      const comparison = compareReads(previous.current, snapshot)
      previous.current = snapshot
      const board = findBoard(window.location.hostname, window.location.pathname)
      setReport(
        JSON.stringify(
          {
            board: board && {
              id: board.id,
              status: board.status,
              identity: board.identity ?? "address"
            },
            idFrom: job.jobId.startsWith("content-") ? "content" : "address",
            compared: t(READ_COMPARISON_KEYS[comparison]),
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
      )
    } else {
      setReport(`${t("ext.dev.noContent")}\n${JSON.stringify(probeSelectors(job.board), null, 2)}`)
    }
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
