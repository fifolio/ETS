import type { PlasmoCSConfig } from "plasmo"
import { useEffect } from "react"

import { DialogContent } from "~components/dialog/dialog-content"
import { useDialogCommands } from "~hooks/use-dialog-commands"
import { useEscapeKey } from "~hooks/use-escape-key"
import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"
import { useDialogStore } from "~stores/dialog/dialog-store"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { PageDiagnostic } from "~components/dialog/page-diagnostic"
import { SelectorLab } from "~components/dialog/selector-lab"
import { OPEN_DIALOG_EVENT } from "~constants/page-events"
import { usePageEvent } from "~hooks/use-page-event"

export const config: PlasmoCSConfig = {
  matches: ["https://*.linkedin.com/*", "https://*.indeed.com/*", "https://*.glassdoor.com/*"]
}

export default function EtsDialog() {
  const t = useTranslate()
  const open = useDialogStore((state) => state.open)
  const close = useDialogStore((state) => state.close)
  const show = useDialogStore((state) => state.show)
  const refresh = useAuthStore((state) => state.refresh)
  const loadPreferences = usePreferencesStore((state) => state.load)
  const direction = usePreferencesStore((state) => state.direction)
  useDialogCommands()
  usePageEvent(OPEN_DIALOG_EVENT, show)
  useEscapeKey(open, close)

  useEffect(() => {
    if (open) void refresh().then(loadPreferences)
  }, [open, refresh, loadPreferences])

  if (!open) return null

  return (
    <div
      onClick={close}
      dir={direction}
      style={{
        position: "fixed", inset: 0, zIndex: 2147483646,
        background: "rgba(0, 0, 0, 0.4)", display: "grid", placeItems: "center"
      }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ets-dialog-title"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
        onKeyUp={(event) => event.stopPropagation()}
        style={{
          background: "#fff", color: "#111", padding: 24,
          borderRadius: 16, width: "min(420px, 90vw)"
        }}>
        <h1 id="ets-dialog-title" style={{ fontSize: 18, margin: 0 }}>
          {t("ext.dialog.title")}
        </h1>
        <DialogContent />
        {process.env.NODE_ENV !== "production" && (
          <>
            <PageDiagnostic />
            <SelectorLab />
          </>
        )}
        <button type="button" onClick={close}>
          {t("ext.dialog.close")}
        </button>
      </div>
    </div>
  )
}