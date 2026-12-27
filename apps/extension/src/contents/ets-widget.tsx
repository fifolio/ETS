import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"

import { InitCircle } from "~components/widget/init-circle"
import { ReasoningBox } from "~components/widget/reasoning-box"
import { ReasoningCircle } from "~components/widget/reasoning-circle"
import { VerdictCircle } from "~components/widget/verdict-circle"
import { BUSY_PHASES } from "~constants/evaluation"
import { useCurrentJob } from "~hooks/use-current-job"
import { useEscapeKey } from "~hooks/use-escape-key"
import { useEvaluationFlow } from "~hooks/use-evaluation-flow"
import { getWidgetStyle } from "~lib/widget/get-widget-style"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"

export const config: PlasmoCSConfig = {
  matches: [
    "https://*.au.seek.com/*",
    "https://*.bayt.com/*",
    "https://*.careerbuilder.ca/*",
    "https://*.careerbuilder.co.uk/*",
    "https://*.careerbuilder.com/*",
    "https://*.dice.com/*",
    "https://*.emploitunisie.com/*",
    "https://*.eures.europa.eu/*",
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
    "https://*.himalayas.app/*",
    "https://*.id.jobstreet.com/*",
    "https://*.indeed.at/*",
    "https://*.indeed.be/*",
    "https://*.indeed.ca/*",
    "https://*.indeed.ch/*",
    "https://*.indeed.co.in/*",
    "https://*.indeed.co.nz/*",
    "https://*.indeed.co.uk/*",
    "https://*.indeed.com.ar/*",
    "https://*.indeed.com.au/*",
    "https://*.indeed.com.br/*",
    "https://*.indeed.com.hk/*",
    "https://*.indeed.com.mx/*",
    "https://*.indeed.com/*",
    "https://*.indeed.de/*",
    "https://*.indeed.es/*",
    "https://*.indeed.fr/*",
    "https://*.indeed.ie/*",
    "https://*.indeed.it/*",
    "https://*.indeed.nl/*",
    "https://*.indeed.sg/*",
    "https://*.jobiclub.com/*",
    "https://*.jobstreet.com/*",
    "https://*.justremote.co/*",
    "https://*.keejob.com/*",
    "https://*.linkedin.com/*",
    "https://*.monster.ca/*",
    "https://*.monster.co.uk/*",
    "https://*.monster.com/*",
    "https://*.monster.de/*",
    "https://*.monster.es/*",
    "https://*.monster.fr/*",
    "https://*.monster.ie/*",
    "https://*.monster.it/*",
    "https://*.monster.nl/*",
    "https://*.monster.se/*",
    "https://*.my.jobstreet.com/*",
    "https://*.naukri.com/*",
    "https://*.naukrigulf.com/*",
    "https://*.nz.seek.com/*",
    "https://*.offre-emploi.tn/*",
    "https://*.optioncarriere.tn/*",
    "https://*.ph.jobstreet.com/*",
    "https://*.reed.co.uk/*",
    "https://*.rekrute.com/*",
    "https://*.remote.co/*",
    "https://*.remoteok.com/*",
    "https://*.remotive.com/*",
    "https://*.seek.co.nz/*",
    "https://*.seek.com.au/*",
    "https://*.seek.com/*",
    "https://*.sg.jobstreet.com/*",
    "https://*.tanitjobs.com/*",
    "https://*.tunisietravail.net/*",
    "https://*.wellfound.com/*",
    "https://*.weworkremotely.com/*",
    "https://*.workingnomads.com/*",
    "https://*.ziprecruiter.co.uk/*",
    "https://*.ziprecruiter.com.au/*",
    "https://*.ziprecruiter.com/*",
    "https://*.ziprecruiter.de/*",
    "https://*.ziprecruiter.fr/*",
    "https://*.ziprecruiter.ie/*",
    "https://*.ziprecruiter.in/*",
    "https://*.ziprecruiter.nz/*",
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
  useEscapeKey(reasoningOpen, closeReasoning)

  return (
    <div className="ets-root" data-theme={theme}>
      {reasoningOpen && result && <ReasoningBox result={result} />}
      <InitCircle busy={BUSY_PHASES.has(phase)} />
      <VerdictCircle job={job} />
      <ReasoningCircle />
    </div>
  )
}