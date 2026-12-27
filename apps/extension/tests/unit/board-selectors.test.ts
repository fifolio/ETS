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
})
