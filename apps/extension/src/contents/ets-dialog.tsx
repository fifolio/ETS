import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"
import { useEffect } from "react"

import { DevTools } from "~components/dialog/dev-tools"
import { DialogContent } from "~components/dialog/dialog-content"
import { DialogHeader } from "~components/dialog/dialog-header"
import { OPEN_DIALOG_EVENT } from "~constants/page-events"
import { useDialogCommands } from "~hooks/use-dialog-commands"
import { useEscapeKey } from "~hooks/use-escape-key"
import { usePageEvent } from "~hooks/use-page-event"
import { getDialogStyle } from "~lib/dialog/get-dialog-style"
import { useAuthStore } from "~stores/auth/auth-store"
import { useDialogStore } from "~stores/dialog/dialog-store"
import { usePreferencesStore } from "~stores/preferences/preferences-store"

export const config: PlasmoCSConfig = {
  matches: ["https://*.linkedin.com/*", "https://*.indeed.com/*", "https://*.glassdoor.com/*"]
}

export const getStyle: PlasmoGetStyle = getDialogStyle

export default function EtsDialog() {
  const open = useDialogStore((state) => state.open)
  const close = useDialogStore((state) => state.close)
  const show = useDialogStore((state) => state.show)
  const refresh = useAuthStore((state) => state.refresh)
  const loadPreferences = usePreferencesStore((state) => state.load)
  const direction = usePreferencesStore((state) => state.direction)
  const theme = usePreferencesStore((state) => state.theme)
  useDialogCommands()
  usePageEvent(OPEN_DIALOG_EVENT, show)
  useEscapeKey(open, close)

  useEffect(() => {
    if (open) void refresh().then(loadPreferences)
  }, [open, refresh, loadPreferences])

  if (!open) return null

  return (
    <div className="ets-modal" data-theme={theme} onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ets-dialog-title"
        className="ets-dialog"
        dir={direction}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
        onKeyUp={(event) => event.stopPropagation()}>
        <div className="ets-dialog__content">
          <DialogHeader />
          <DialogContent />
          {process.env.NODE_ENV !== "production" && <DevTools />}
        </div>
      </div>
    </div>
  )
}