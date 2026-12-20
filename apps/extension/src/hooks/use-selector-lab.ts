import { useState } from "react"

import { useTranslate } from "~hooks/use-translate"
import { buildOutline } from "~lib/lab/build-outline"
import { diffUrls } from "~lib/lab/diff-urls"
import { scanPage } from "~lib/lab/scan-page"
import { fromStored, toStored } from "~lib/lab/snapshot-codec"
import { clearSnapshot, loadSnapshot, saveSnapshot } from "~lib/lab/snapshot-storage"

export function useSelectorLab() {
  const t = useTranslate()
  const [report, setReport] = useState<string[]>([])
  const [outline, setOutline] = useState("")
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)

  async function run(task: () => Promise<void>) {
    setBusy(true)
    setCopied(false)
    try {
      await task()
    } finally {
      setBusy(false)
    }
  }

  const capture = () =>
    run(async () => {
      const nodes = scanPage()
      await saveSnapshot(toStored(window.location.href, nodes))
      setOutline("")
      setReport([`${t("ext.lab.captured")} ${nodes.size}`, window.location.href])
    })

  const compare = () =>
    run(async () => {
      const stored = await loadSnapshot()
      if (!stored) {
        setReport([t("ext.lab.nothingCaptured")])
        return
      }
      if (stored.url === window.location.href) {
        setReport([t("ext.lab.sameJob")])
        return
      }
      const result = buildOutline(document.body, scanPage(), fromStored(stored))
      setOutline(result.text)
      setReport([
        `${t("ext.lab.changed")} ${result.changedCount}`,
        `${t("ext.lab.size")} ${result.text.length}`,
        ...(result.truncated ? [t("ext.lab.truncated")] : []),
        t("ext.lab.urlChanges"),
        ...diffUrls(stored.url, window.location.href)
      ])
    })

  const clear = () =>
    run(async () => {
      await clearSnapshot()
      setOutline("")
      setReport([])
    })

  async function copyOutline() {
    await navigator.clipboard.writeText(outline)
    setCopied(true)
  }

  return { report, outline, copied, busy, capture, compare, clear, copyOutline }
}