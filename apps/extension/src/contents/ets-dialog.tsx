import type { PlasmoCSConfig } from "plasmo"

import { useDialogCommands } from "~hooks/use-dialog-commands"
import { useEscapeKey } from "~hooks/use-escape-key"
import { useTranslate } from "~hooks/use-translate"
import { useDialogStore } from "~stores/dialog/dialog-store"

export const config: PlasmoCSConfig = {
  matches: ["https://*.linkedin.com/*", "https://*.indeed.com/*", "https://*.glassdoor.com/*"]
}

export default function EtsDialog() {
  const t = useTranslate()
  const open = useDialogStore((state) => state.open)
  const close = useDialogStore((state) => state.close)
  useDialogCommands()
  useEscapeKey(open, close)

  if (!open) return null

  return (
    <div
      onClick={close}
      style={{
        position: "fixed", inset: 0, zIndex: 2147483646,
        background: "rgba(0, 0, 0, 0.4)", display: "grid", placeItems: "center"
      }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ets-dialog-title"
        onClick={(event) => event.stopPropagation()}
        style={{
          background: "#fff", color: "#111", padding: 24,
          borderRadius: 16, width: "min(420px, 90vw)"
        }}>
        <h1 id="ets-dialog-title" style={{ fontSize: 18, margin: 0 }}>
          {t("ext.dialog.title")}
        </h1>
        <p>{t("ext.dialog.comingSoon")}</p>
        <button type="button" onClick={close}>
          {t("ext.dialog.close")}
        </button>
      </div>
    </div>
  )
}