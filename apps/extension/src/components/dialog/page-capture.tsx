import { useState } from "react"

import { useTranslate } from "~hooks/use-translate"
import { capturePage } from "~lib/capture/capture-page"
import { copyText } from "~lib/capture/copy-text"
import { captureFileName, downloadText } from "~lib/capture/download-text"

type Status = "idle" | "working" | "copied" | "failed"

/** Developer tool: one click copies the whole page (outline, landmarks, selectors). */
export function PageCapture() {
  const t = useTranslate()
  const [status, setStatus] = useState<Status>("idle")
  const [size, setSize] = useState(0)

  const capture = () => capturePage(document, window.location.href)

  async function onCapture() {
    setStatus("working")
    const text = capture()
    setSize(text.length)
    setStatus((await copyText(text)) ? "copied" : "failed")
  }

  function onDownload() {
    const text = capture()
    setSize(text.length)
    downloadText(text, captureFileName(window.location.hostname))
  }

  return (
    <section className="ets-dev__section">
      <div className="ets-dev__buttons">
        <button
          type="button"
          className="ets-btn ets-btn--small"
          onClick={onCapture}
          disabled={status === "working"}>
          {status === "working" ? t("ext.dev.capturing") : t("ext.dev.capture")}
        </button>
        <button type="button" className="ets-btn ets-btn--small" onClick={onDownload}>
          {t("ext.dev.download")}
        </button>
      </div>
      {status === "copied" && <p>{`${t("ext.dev.copied")} (${size})`}</p>}
      {status === "failed" && <p>{t("ext.dev.copyFailed")}</p>}
    </section>
  )
}
