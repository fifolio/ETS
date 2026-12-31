import { describe, expect, it } from "vitest"

import { JOB_BOARDS } from "~constants/job-boards"
import { detectBoard } from "~lib/jobs/detect-board"
import { findJobPage } from "~lib/jobs/find-job-page"

// [board, a real job address from the research sheet, the job id read from it]
const SAMPLES: [string, string, string][] = [
  ["keejob", "https://www.keejob.com/offres-emploi/250422/auditeur-maintenance-parc-roulant/", "250422"],
  ["tunisietravail", "https://www.tunisietravail.net/monoprix-recrute-chef-de-rayon-sousse-134033/", "134033"],
  ["optioncarriere", "https://www.optioncarriere.tn/jobad/tn2253972db36f4838cbe4f08c79fcb651", "tn2253972db36f4838cbe4f08c79fcb651"],
  ["emploitunisie", "https://www.emploitunisie.com/offre-emploi-tunisie/assistant-administratif-tunis-279553", "279553"],
  ["rekrute", "https://www.rekrute.com/offre-emploi-responsable-moa-recrutement-confidentiel-tunis-189546.html", "189546"],
  ["farojob", "https://www.farojob.net/jobs/ambiantica-recrute-technicien-maintenance-2/", "ambiantica-recrute-technicien-maintenance-2"],
  ["offre-emploi", "https://www.offre-emploi.tn/offres-emploi/media-buyer-110929/", "110929"],
  ["offre-emploi", "https://www.offre-emploi.tn/offres-emploi/comptabilite-finance-statistiques/directeur-trice-administratif-ve-et-financier-ere-110918/", "110918"],
  ["monster", "https://www.monster.com/job-openings/software-engineer-backend-remote--1a149541-8e28-4427-a9d4-fdf4fff496f8", "1a149541-8e28-4427-a9d4-fdf4fff496f8"],
  ["ziprecruiter", "https://www.ziprecruiter.com/c/practicematch/Job/Software-Engineer-(Remote)/-in-Remote,US?jid=0b01653d169e8011", "0b01653d169e8011"],
  ["careerbuilder", "https://www.careerbuilder.com/job-details/software-engineer-fully-remote-new-york-ny--f38a5cdc-ae72-4084-b2f5-9f32a4f3cc3f", "f38a5cdc-ae72-4084-b2f5-9f32a4f3cc3f"],
  ["wellfound", "https://wellfound.com/jobs/5314677-software-engineer-full-stack", "5314677"],
  ["dice", "https://www.dice.com/job-detail/b0570f62-950f-44d0-8bd1-d75a6264b3d4", "b0570f62-950f-44d0-8bd1-d75a6264b3d4"],
  ["arc", "https://arc.dev/remote-jobs/details/platform-engineer-sre-cloud-security-perm-canada-q964462vse", "q964462vse"],
  ["arc", "https://arc.dev/remote-jobs/j/viso-trust-senior-software-engineer-ai-platform-and-infrastructure-q95b5v3ogk", "q95b5v3ogk"],
  ["jobright", "https://jobright.ai/jobs/info/6a4fe2de9469c0662034f404", "6a4fe2de9469c0662034f404"],
  ["eures", "https://europa.eu/eures/portal/jv-se/jv-details/MTIzNDU2?lang=en", "MTIzNDU2"],
  ["eures", "https://ec.europa.eu/eures/eures-searchengine/page/main?lang=en#/jv-details/abc-123", "abc-123"],
  ["reed", "https://www.reed.co.uk/jobs/senior-software-engineer-reference-data-platform-python-oracle-citi/57687096", "57687096"],
  ["seek", "https://www.seek.com.au/job/96496304?type=standard", "96496304"],
  ["naukri", "https://www.naukrigulf.com/net-c-developer-jobs-in-dubai-uae-in-dicetek-llc-4-to-8-years-m-cd-41691-jid-221226000136", "221226000136"],
  ["naukri", "https://www.naukrigulf.com/operations-director-jobs-in-abu-dhabi-uae-in-client-of-first-medical-center-10-to-15-years-n-cd-50000627-jid-101226500115?jdSrc=jdSimJobs", "101226500115"],
  ["bayt", "https://www.bayt.com/en/tunisia/jobs/software-developer-jobs/?jobId=66502456", "66502456"],
  ["workingnomads", "https://www.workingnomads.com/jobs?job=relentlessly-curious-payments-operations-specialist-ynab", "relentlessly-curious-payments-operations-specialist-ynab"],
  ["seek", "https://au.seek.com/jobs-in-accounting?jobId=96585299", "96585299"],
  ["flexjobs", "https://www.flexjobs.com/publicjobs/staff-software-engineer-developer-experience", "staff-software-engineer-developer-experience"],
  ["seek", "https://www.seek.co.nz/software-developer-jobs?jobId=96496304", "96496304"],
  ["jobstreet", "https://my.jobstreet.com/job/12345678", "12345678"],
  ["jobstreet", "https://my.jobstreet.com/software-developer-jobs?jobId=87654321", "87654321"],
  ["bayt", "https://www.bayt.com/en/tunisia/jobs/software-developer-software-engineer-66502456/", "66502456"],
  ["gulftalent", "https://www.gulftalent.com/uae/jobs/backend-developer-665053", "665053"],
  ["naukri", "https://www.naukri.com/job-listings-software-developer-endivite-technologies-bengaluru-1-to-4-years-141226504440", "141226504440"],
  ["weworkremotely", "https://weworkremotely.com/remote-jobs/fansapi-technical-support-engineer-laravel-php", "fansapi-technical-support-engineer-laravel-php"],
  ["remoteok", "https://remoteok.com/remote-jobs/remote-director-customer-services-elation-health-1138858", "1138858"],
  ["remotive", "https://remotive.com/remote-jobs/marketing/remote-office-assistant-1680495", "1680495"],
  ["remotive", "https://remotive.com/remote/jobs/software-development/ai-internal-tools-engineer-6923931", "6923931"],
  ["flexjobs", "https://www.flexjobs.com/gjw/adoreal/video-editor/publicjobs?id=cbcbeac9-4ebc-4240-83ea-67bc6825a3ec", "cbcbeac9-4ebc-4240-83ea-67bc6825a3ec"],
  ["workingnomads", "https://www.workingnomads.com/jobs/senior-backend-developer-python-proxify-2086725", "senior-backend-developer-python-proxify-2086725"],
  ["himalayas", "https://himalayas.app/companies/vbuzz-marketing/jobs/chat-support-specialist-digital-media-brands", "chat-support-specialist-digital-media-brands"],
  ["remoteco", "https://remote.co/job-details/incredible-social-designer-fb165f31-134e-451a-bc04-b77660e70d58", "incredible-social-designer-fb165f31-134e-451a-bc04-b77660e70d58"],
  ["justremote", "https://justremote.co/remote-developer-jobs/demo-engineer-launchdarkly", "demo-engineer-launchdarkly"],
  ["hi-talents", "https://hi-talents.com/internships/software-engineer", "software-engineer"],
  ["hi-talents", "https://hi-talents.com/en/internships/product-designer/", "product-designer"]
]

// Pages of a board that are not a job.
const NOT_JOBS = [
  "https://www.keejob.com/offres-emploi/",
  "https://www.reed.co.uk/jobs/software-engineer-jobs",
  "https://weworkremotely.com/remote-jobs/new",
  "https://weworkremotely.com/remote-jobs/search?term=python",
  "https://www.workingnomads.com/jobs?category=development",
  "https://justremote.co/remote-developer-jobs",
  "https://www.seek.com.au/software-developer-jobs",
  "https://europa.eu/eures/portal/jv-se/search",
  "https://hi-talents.com/internships/categories",
  "https://hi-talents.com/en/internships/categories/design"
]

describe("job board addresses", () => {
  it.each(SAMPLES)("%s reads the job id of %s", (board, href, id) => {
    const found = findJobPage(href)
    expect(found?.board).toBe(board)
    expect(found?.jobId).toBe(id)
  })

  it.each(NOT_JOBS)("%s is not a job", (href) => {
    expect(findJobPage(href)).toBeNull()
  })

  it("keeps the address of a job free of tracking parameters", () => {
    const found = findJobPage("https://www.ziprecruiter.com/c/x/Job/y/-in-Remote,US?jid=0b01653d169e8011&lk=abc&utm=1")
    expect(found?.url).toBe("https://www.ziprecruiter.com/c/x/Job/y/-in-Remote,US?jid=0b01653d169e8011")
  })

  it("stores one address per job, whatever route showed it", () => {
    const direct = findJobPage("https://www.workingnomads.com/jobs/ynab-role")
    const inSite = findJobPage("https://www.workingnomads.com/jobs?job=ynab-role")
    expect(inSite?.url).toBe(direct?.url)
    expect(findJobPage("https://au.seek.com/jobs-in-accounting?jobId=96585299&x=1")?.url).toBe("https://au.seek.com/job/96585299")
    expect(findJobPage("https://my.jobstreet.com/software-developer-jobs?jobId=87654321")?.url).toBe("https://my.jobstreet.com/job/87654321")
  })

  it("knows countries of the same board", () => {
    expect(detectBoard("www.glassdoor.fr")).toBe("glassdoor")
    expect(detectBoard("fr.indeed.com")).toBe("indeed")
    expect(detectBoard("au.seek.com")).toBe("seek")
    expect(detectBoard("sg.jobstreet.com")).toBe("jobstreet")
    expect(detectBoard("europa.eu", "/eures/portal")).toBe("eures")
  })

  it("does not take other sites for a board", () => {
    expect(detectBoard("notlinkedin.com")).toBeNull()
    expect(detectBoard("linkedin.com.evil.io")).toBeNull()
    expect(detectBoard("europa.eu", "/other")).toBeNull()
  })

  it("has unique ids and valid address patterns", () => {
    const ids = JOB_BOARDS.map((board) => board.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const board of JOB_BOARDS) {
      expect(board.hosts.length).toBeGreaterThan(0)
      if (board.address) expect(() => new RegExp(board.address!.replace("{uuid}", "x"))).not.toThrow()
    }
  })
})
