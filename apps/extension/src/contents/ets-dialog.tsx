import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"
import { useEffect } from "react"

import { DevTools } from "~components/dialog/dev-tools"
import { DialogContent } from "~components/dialog/dialog-content"
import { ReportDialog } from "~components/report/report-dialog"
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
  matches: [
    "https://*.bayt.com/*",
    "https://*.careerbuilder.ca/*",
    "https://*.careerbuilder.co.uk/*",
    "https://*.careerbuilder.com/*",
    "https://*.dice.com/*",
    "https://*.emploitunisie.com/*",
    "https://*.farojob.net/*",
    "https://*.flexjobs.com/*",
    "https://*.glassdoor.at/*",
    "https://*.glassdoor.be/*",
    "https://*.glassdoor.ca/*",
    "https://*.glassdoor.ch/*",
    "https://*.glassdoor.co.in/*",
    "https://*.glassdoor.co.nz/*",
    "https://*.glassdoor.co.uk/*",
    "https://*.glassdoor.com.ar/*",
    "https://*.glassdoor.com.au/*",
    "https://*.glassdoor.com.br/*",
    "https://*.glassdoor.com.hk/*",
    "https://*.glassdoor.com.mx/*",
    "https://*.glassdoor.com/*",
    "https://*.glassdoor.de/*",
    "https://*.glassdoor.es/*",
    "https://*.glassdoor.fr/*",
    "https://*.glassdoor.ie/*",
    "https://*.glassdoor.it/*",
    "https://*.glassdoor.nl/*",
    "https://*.glassdoor.sg/*",
    "https://*.gulftalent.com/*",
    "https://*.hi-talents.com/*",
    "https://*.himalayas.app/*",
    "https://*.indeed.com/*",
    "https://*.jobiclub.com/*",
    "https://*.jobright.ai/*",
    "https://*.jobstreet.co.id/*",
    "https://*.jobstreet.com.my/*",
    "https://*.jobstreet.com.ph/*",
    "https://*.jobstreet.com.sg/*",
    "https://*.jobstreet.com/*",
    "https://*.justremote.co/*",
    "https://*.keejob.com/*",
    "https://*.linkedin.com/*",
    "https://*.monster.at/*",
    "https://*.monster.be/*",
    "https://*.monster.ca/*",
    "https://*.monster.ch/*",
    "https://*.monster.co.uk/*",
    "https://*.monster.com/*",
    "https://*.monster.de/*",
    "https://*.monster.es/*",
    "https://*.monster.fr/*",
    "https://*.monster.ie/*",
    "https://*.monster.it/*",
    "https://*.monster.lu/*",
    "https://*.monster.nl/*",
    "https://*.monster.se/*",
    "https://*.naukri.com/*",
    "https://*.naukrigulf.com/*",
    "https://*.offre-emploi.tn/*",
    "https://*.optioncarriere.tn/*",
    "https://*.reed.co.uk/*",
    "https://*.rekrute.com/*",
    "https://*.remote.co/*",
    "https://*.remoteok.com/*",
    "https://*.remotive.com/*",
    "https://*.seek.co.nz/*",
    "https://*.seek.com.au/*",
    "https://*.seek.com/*",
    "https://*.tanitjobs.com/*",
    "https://*.tunisietravail.net/*",
    "https://*.wellfound.com/*",
    "https://*.weworkremotely.com/*",
    "https://*.workingnomads.com/*",
    "https://*.ziprecruiter.ca/*",
    "https://*.ziprecruiter.co.uk/*",
    "https://*.ziprecruiter.com/*",
    "https://*.ziprecruiter.de/*",
    "https://*.ziprecruiter.ie/*",
    "https://arc.dev/remote-jobs/*",
    "https://ec.europa.eu/eures/*",
    "https://europa.eu/eures/*"
  ]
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

  if (!open) return <ReportDialog />

  return (
    <>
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
      <ReportDialog />
    </>
  )
}