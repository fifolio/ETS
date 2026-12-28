import { beforeEach, describe, expect, it } from "vitest"

import { findJobPage } from "~lib/jobs/find-job-page"
import { readJobPage } from "~lib/jobs/read-job-page"

const LONG = "Responsibilities include building services, reviewing code and supporting customers. ".repeat(6)

function setPage(html: string, posting?: Record<string, unknown>) {
  document.head.innerHTML = ""
  document.body.innerHTML = html
  if (posting) {
    const script = document.createElement("script")
    script.type = "application/ld+json"
    script.textContent = JSON.stringify({ "@type": "JobPosting", ...posting })
    document.head.appendChild(script)
  }
}

describe("boards read with selectors from the registry", () => {
  beforeEach(() => setPage(""))

  it("jobstreet: reads the job drawer of a page whose address has no job", () => {
    const href = "https://my.jobstreet.com/?icmpid=js_global_landing_page"
    setPage(`<ul data-automation="feedJobs"><li>${LONG}</li></ul>`)
    expect(findJobPage(href, document)).toBeNull()

    setPage(`<div role="dialog" aria-label="Job details" id="homepageDrawer">
      <h1 data-automation="job-detail-title"><a>Customer Success Manager</a></h1>
      <span data-automation="advertiser-name">Teleperformance </span>
      <div>${LONG}</div></div>`)
    const first = findJobPage(href, document)
    expect(first?.jobId).toMatch(/^content-/)
    const content = readJobPage("jobstreet", document, href)
    expect(content?.title).toBe("Customer Success Manager")
    expect(content?.company).toBe("Teleperformance")
    expect(content?.matched.description).toContain("dialog")

    setPage(`<div role="dialog" aria-label="Job details"><h1 data-automation="job-detail-title">Sales Coordinator</h1>
      <span data-automation="advertiser-name">Green Harvest</span><div>${LONG} Farm.</div></div>`)
    expect(findJobPage(href, document)?.jobId).not.toBe(first?.jobId)
  })

  it("seek: never falls back to the search page text when the job pane is not loaded", () => {
    setPage(`<h1>3,692 accounting jobs</h1><article>${LONG}</article>`)
    expect(readJobPage("seek", document, "https://au.seek.com/jobs-in-accounting?jobId=96585299")).toBeNull()
  })

  it("bayt: reads the mini job view", () => {
    setPage(`<div id="jsMiniJobView"><h2 id="jobViewJobTitle"><a>Software Developer</a></h2>
      <a class="t-default" href="/en/international/jobs/kaoun-jobs/">Kaoun</a>
      <div data-jb-field="description">${LONG}</div></div>`)
    const content = readJobPage("bayt", document, "https://www.bayt.com/en/tunisia/jobs/x-jobs/?jobId=66502456")
    expect(content?.title).toBe("Software Developer")
    expect(content?.company).toBe("Kaoun")
  })

  it("bayt: a direct job page reads the description, the skills and the job details", () => {
    setPage(`<div id="job_card"><div class="card-head">
        <h1 id="job_title" data-jb-field="title">Data Analyst</h1><a class="t-default" href="/en/company/peroptyx-2218886/"><span>Peroptyx</span></a></div>
      <div>
        <div class="card-content p20t is-spaced"><div class="t-break" data-jb-field="description">${LONG}</div></div>
        <div class="card-content is-spaced t-break"><div data-jb-field="skills"><p><b>Ideal Candidate</b></p><ul><li>Fluent in English and Arabic</li></ul></div></div>
        <div class="card-content"><div data-automation-id="label_Degree">Degree</div><div>High school or equivalent</div></div>
      </div></div>`)
    const content = readJobPage("bayt", document, "https://www.bayt.com/en/saudi-arabia/jobs/data-analyst-5517371/")
    expect(content?.title).toBe("Data Analyst")
    expect(content?.company).toBe("Peroptyx")
    expect(content?.text).toContain("Ideal Candidate")
    expect(content?.text).toContain("High school or equivalent")
  })

  it("bayt: the split view reads the description and what follows it", () => {
    setPage(`<div id="jsMiniJobView"><h2 id="jobViewJobTitle"><a>Software Developer</a></h2><a class="t-default" href="/en/international/jobs/kaoun-jobs/">Kaoun</a>
      <div class="card-content"><div class="u-scrolly"><div class="card-content"><div data-jb-field="description">${LONG}</div></div>
      <div class="card-content"><h3>Skills</h3><p>TypeScript, Python</p></div></div></div></div>`)
    const content = readJobPage("bayt", document, "https://www.bayt.com/en/tunisia/jobs/x-jobs/?jobId=66502456")
    expect(content?.company).toBe("Kaoun")
    expect(content?.text).toContain("TypeScript, Python")
  })

  it("gulftalent: the full description from the page, the company from the JobPosting data", () => {
    setPage(
      `<h1 data-cy="job-title"><strong>Restaurant Supervisor</strong></h1>
       <div class="panel-body content-visibility-auto job-description">Salary AED 7,500. ${LONG}</div>`,
      { title: "Restaurant Supervisor", description: LONG, hiringOrganization: { name: "RTC-1" } }
    )
    const content = readJobPage("gulftalent", document, "https://www.gulftalent.com/uae/jobs/restaurant-supervisor-665057")
    expect(content?.company).toBe("RTC-1")
    expect(content?.matched.company).toBe("jsonld")
    expect(content?.text).toContain("Salary AED 7,500")
  })

  it("reed: reads the job drawer, and still reads a direct job page from its JobPosting data", () => {
    setPage(`<div role="dialog"><div data-qa="job-details-drawer-modal-main-wrapper"><h2>Data Analyst</h2>${LONG}</div></div>`)
    const drawer = readJobPage("reed", document, "https://www.reed.co.uk/jobs/it-jobs?sid=1")
    expect(drawer?.title).toBe("Data Analyst")

    setPage("<h1>Data Analyst</h1>", { title: "Data Analyst", description: LONG, hiringOrganization: { name: "Citi" } })
    expect(readJobPage("reed", document, "https://www.reed.co.uk/jobs/x/57687096")?.matched.description).toBe("jsonld")
  })

  it("tanitjobs: a list route reads the job open in the side pane, not the list", () => {
    setPage(`<div class="sj-jobs-list"><div class="sj-job-card"><a>Other job one</a></div><div class="sj-job-card"><a>Other job two</a></div></div>
      <div id="sj-detail-pane"><div class="details-header"><div class="top-annonce"><h1 class="details-header__title">Technico-commercial (H/F)</h1>
      <ul><li class="listing-item__info--item-company">Sotuplex -</li><li>Tunis</li></ul><button>Postuler maintenant</button></div>
      <div class="detail-offre"><h3>Description de l'emploi</h3><div>${LONG}</div><h3>Exigences de l'emploi</h3><div>Bac+2</div></div></div></div>`)
    const content = readJobPage("tanitjobs", document, "https://www.tanitjobs.com/states/jobs-in-sfax/")
    expect(content?.title).toBe("Technico-commercial (H/F)")
    expect(content?.company).toBe("Sotuplex")
    expect(content?.text).toContain("Bac+2")
    expect(content?.text).not.toContain("Other job one")
    expect(content?.text).not.toContain("Postuler maintenant")
  })

  it("jobiclub: the list page reads the job open in the details pane and takes its id from ?job=", () => {
    setPage(`<section aria-label="Search results"><ul><li><article><h3><a>Other job one</a></h3></article></li></ul></section>
      <section aria-label="Job details"><article><div><header><span>Sales</span><h2>Responsable Export</h2>
      <div><a><span>Med Oil Company</span></a><span>Ben Arous</span></div></header>
      <div><p>Posting checked</p><section><h3>About the role</h3><div>${LONG}</div></section><section><h3>At a glance</h3><ul><li>Bac+3</li></ul></section></div></div>
      <div><a>Apply now</a></div></article></section>`)
    const href = "https://jobiclub.com/en-tn/jobs?job=11454&q=x"
    const content = readJobPage("jobiclub", document, href)
    expect(content?.title).toBe("Responsable Export")
    expect(content?.company).toBe("Med Oil Company")
    expect(content?.text).toContain("Bac+3")
    expect(content?.text).not.toContain("Other job one")
    const page = findJobPage(href, document)
    expect(page?.jobId).toBe("11454")
    expect(page?.url).toBe("https://jobiclub.com/en-tn/jobs?job=11454")
  })

  it("monster: a search page reads the job open in the split view, whose address never changes", () => {
    setPage(`<div id="JobCardGrid"><article data-testid="JobCard"><h2><span data-testid="jobTitle">Other card</span><span data-testid="company">Other Co</span></h2></article></div>
      <div id="BigJobCardId"><div data-testid="svx-job-view-wrapper"><div><h2 data-testid="jobTitle">Delivery Driver - Beaumont</h2>
      <a><span data-testid="company">TUFF SHED. INC.</span></a><button>Apply</button></div>
      <div><div data-testid="skill-matching-section">Upload your resume</div>
      <div><h2>Description</h2><div data-testid="svx-description-container-inner"><div>${LONG}</div></div></div></div></div></div>`)
    const href = "https://www.monster.com/jobs/q-delivery-driver-jobs?et=REMOTE"
    const content = readJobPage("monster", document, href)
    expect(content?.title).toBe("Delivery Driver - Beaumont")
    expect(content?.company).toBe("TUFF SHED. INC.")
    expect(content?.text).toContain("Responsibilities")
    expect(content?.text).not.toContain("Other card")
    expect(findJobPage(href, document)?.jobId).toMatch(/^content-/)
  })

  it("careerbuilder: a search page reads the highlights and the description of the open job", () => {
    setPage(`<div id="JobCardGrid"><article data-testid="JobCard"><h2><span data-testid="jobTitle">Other card</span><span data-testid="company">Other Co</span></h2></article></div>
      <div id="BigJobCardId"><div data-testid="svx-job-view-wrapper"><div><h2 data-testid="jobTitle">Customer Service Rep II</h2>
      <a><span data-testid="company">HireTalent</span></a><button>Quick Apply</button></div>
      <div><div><h2>Highlights</h2><div data-testid="svx-highlights-container-inner">Superior customer service skills</div></div>
      <div><h2>Description</h2><div data-testid="svx-description-container-inner">${LONG}</div></div></div></div></div>`)
    const href = "https://www.careerbuilder.com/jobs-in-atlanta,ga?et=REMOTE"
    const content = readJobPage("careerbuilder", document, href)
    expect(content?.title).toBe("Customer Service Rep II")
    expect(content?.company).toBe("HireTalent")
    expect(content?.text).toContain("Superior customer service skills")
    expect(content?.text).toContain("Responsibilities")
    expect(content?.text).not.toContain("Other card")
    expect(findJobPage(href, document)?.jobId).toMatch(/^content-/)
  })

  it("dice: the search page reads the job open in the detail pane and takes its id from ?selectedJobId=", () => {
    setPage(`<div role="list"><div data-testid="job-card"><a data-testid="job-search-job-detail-link">Other job</a></div></div>
      <aside data-testid="job-detail-pane"><div><div data-testid="job-detail-header-card"><div class="grid"><div class="flex"><div><h1>Principal Systems Engineer</h1></div>
      <div data-testid="job-detail-header-action-group"><a data-testid="apply-button">Apply Now</a></div></div>
      <div class="col-start-1 row-start-2"><a>SAIC</a></div></div></div>
      <div class="grid"><div><div><h4>SAIC</h4></div>
      <div class="flex"><div class="flex"><h2>Job Details</h2><div><h3>Skills</h3><ul><li>Security Clearance</li></ul><h3>Summary</h3><div class="ULjSeq_jobDescription">${LONG}</div></div></div></div>
      <div class="flex"><h2>Company Info</h2><div class="flex"><h3>About SAIC</h3></div><div>Premier integrator</div></div></div>
      <div><h2>Similar Jobs</h2><div>Similar job text</div></div></div></div></aside>`)
    const href = "https://www.dice.com/jobs?selectedJobId=95a34eb4-dc8c-4113-b6b6-73fb95843647&filters=x"
    const content = readJobPage("dice", document, href)
    expect(content?.title).toBe("Principal Systems Engineer")
    expect(content?.company).toBe("SAIC")
    expect(content?.text).toContain("Security Clearance")
    expect(content?.text).toContain("Responsibilities")
    expect(content?.text).not.toContain("Other job")
    expect(content?.text).not.toContain("Similar job text")
    const page = findJobPage(href, document)
    expect(page?.jobId).toBe("95a34eb4-dc8c-4113-b6b6-73fb95843647")
    expect(page?.url).toBe("https://www.dice.com/jobs?selectedJobId=95a34eb4-dc8c-4113-b6b6-73fb95843647")
  })
})
