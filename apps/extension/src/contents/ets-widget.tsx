import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"

import { InitCircle } from "~components/widget/init-circle"
import { ReportCircle } from "~components/widget/report-circle"
import { ReasoningBox } from "~components/widget/reasoning-box"
import { ReasoningCircle } from "~components/widget/reasoning-circle"
import { VerdictCircle } from "~components/widget/verdict-circle"
import { BUSY_PHASES } from "~constants/evaluation"
import { useCurrentJob } from "~hooks/use-current-job"
import { useEscapeKey } from "~hooks/use-escape-key"
import { useEvaluationFlow } from "~hooks/use-evaluation-flow"
import { useReportTracking } from "~hooks/use-report-tracking"
import { getWidgetStyle } from "~lib/widget/get-widget-style"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"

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

export const getStyle: PlasmoGetStyle = getWidgetStyle

export default function EtsWidget() {
  const job = useCurrentJob()
  const phase = useWidgetStore((state) => state.phase)
  const result = useWidgetStore((state) => state.result)
  const reasoningOpen = useWidgetStore((state) => state.reasoningOpen)
  const closeReasoning = useWidgetStore((state) => state.closeReasoning)
  const theme = usePreferencesStore((state) => state.theme)

  useEvaluationFlow(job)
  useReportTracking(job)
  useEscapeKey(reasoningOpen, closeReasoning)

  return (
    <div className="ets-root" data-theme={theme}>
      {reasoningOpen && result && <ReasoningBox result={result} />}
      <InitCircle busy={BUSY_PHASES.has(phase)} />
      <VerdictCircle job={job} />
      <ReasoningCircle />
      <ReportCircle job={job} />
    </div>
  )
}