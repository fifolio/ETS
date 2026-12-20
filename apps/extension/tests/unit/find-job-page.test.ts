import { describe, expect, it } from "vitest"
import { Window } from "happy-dom"

import { findJobPage } from "~lib/jobs/find-job-page"

describe("LinkedIn", () => {
  it("reads the ID from a job view address with a slug", () => {
    const url = "https://www.linkedin.com/jobs/view/software-engineer-ii-backend-identity-decisioning-at-affirm-4470016722"
    expect(findJobPage(url)).toEqual({
      board: "linkedin",
      jobId: "4470016722",
      url: "https://www.linkedin.com/jobs/view/4470016722/"
    })
  })

  it("reads a plain numeric job address", () => {
    expect(findJobPage("https://www.linkedin.com/jobs/view/2635675045")?.jobId).toBe("2635675045")
  })

  it("gives a search page with a selected job the same address as the job's own page", () => {
    const fromSearch = findJobPage(
      "https://www.linkedin.com/jobs/search/?keywords=react&currentJobId=3901234567&geoId=1&refId=abc"
    )
    const direct = findJobPage("https://www.linkedin.com/jobs/view/3901234567/")
    expect(fromSearch?.url).toBe(direct?.url)
  })

  it("ignores pages that are not a job", () => {
    expect(findJobPage("https://www.linkedin.com/feed/")).toBeNull()
    expect(findJobPage("https://www.linkedin.com/jobs/")).toBeNull()
  })
})

describe("Indeed", () => {
  it("reads a viewjob address and drops the tracking parameters", () => {
    expect(findJobPage("https://www.indeed.com/viewjob?jk=38f72d1f483c90a7&from=serp")).toEqual({
      board: "indeed",
      jobId: "38f72d1f483c90a7",
      url: "https://www.indeed.com/viewjob?jk=38f72d1f483c90a7"
    })
  })

  it("reads the selected job of a search page, on a country site, in lower case", () => {
    expect(findJobPage("https://tn.indeed.com/jobs?q=dev&vjk=34D831DDBCDD8E9E")?.url).toBe(
      "https://tn.indeed.com/viewjob?jk=34d831ddbcdd8e9e"
    )
  })

  it("ignores a search page without a selected job", () => {
    expect(findJobPage("https://www.indeed.com/jobs?q=dev")).toBeNull()
  })
})

describe("Glassdoor", () => {
  it("detects changed displayed job content when the search URL stays the same", () => {
    const window = new Window()
    const url = "https://www.glassdoor.com/Job/dallas-financial-analyst-jobs-SRCH_IL.0,6_IC1139977_KO7,24.htm"
    const description =
      "This role supports financial planning, forecasting, reporting, and analysis. ".repeat(5)
    window.document.body.innerHTML = `
      <div data-test="job-details-header"><h1>Financial Analyst</h1></div>
      <div data-test="employer-name">First Company</div>
      <div data-test="jobDescriptionContent">${description}</div>
    `
    const first = findJobPage(url, window.document)

    window.document.querySelector("h1")!.textContent = "Senior Financial Analyst"
    window.document.querySelector("[data-test='employer-name']")!.textContent = "Second Company"
    window.document.querySelector("[data-test='jobDescriptionContent']")!.textContent =
      `${description} Additional responsibilities for the new role.`
    const second = findJobPage(url, window.document)

    expect(first?.url).not.toBe(second?.url)
    expect(first?.jobId).not.toBe(second?.jobId)
  })

  it("tracks the selected listing when the search URL keeps the jl parameter", () => {
    const window = new Window()
    const url = "https://www.glassdoor.com/Job/dalton-marketing-jobs-SRCH_IL.0,6.htm?jl=1010000000001"
    window.document.body.innerHTML = `
      <article data-job-id="1010000000002" class="selected">
        <a href="/job-listing/second-role.htm?jl=1010000000002">Second role</a>
      </article>
    `

    expect(findJobPage(url, window.document)).toEqual({
      board: "glassdoor",
      jobId: "1010000000002",
      url: "https://www.glassdoor.com/job-listing/j?jl=1010000000002"
    })
  })

  it("reads the selected listing from a search page", () => {
    const window = new Window()
    window.document.body.innerHTML = `
      <a aria-selected="true" href="/partner/jobListing.htm?jl=1010304892513&jobListingId=1010304892513">
        Marketing Specialist
      </a>
    `

    expect(
      findJobPage(
        "https://www.glassdoor.com/Job/dalton-marketing-jobs-SRCH_IL.0,6_IC1155803_KO7,16.htm",
        window.document
      )
    ).toEqual({
      board: "glassdoor",
      jobId: "1010304892513",
      url: "https://www.glassdoor.com/job-listing/j?jl=1010304892513"
    })
  })

  it("keeps a listing page's own address and drops the other parameters", () => {
    const path = "/job-listing/software-engineering-manager-spang-company-JV_IC1145800_KO0,28_KE29,42.htm"
    expect(findJobPage(`https://www.glassdoor.com${path}?jl=1010205632661&utm_source=x`)).toEqual({
      board: "glassdoor",
      jobId: "1010205632661",
      url: `https://www.glassdoor.com${path}?jl=1010205632661`
    })
  })

  it("builds a stable address for a search page with a selected job", () => {
    const url = "https://www.glassdoor.com/Job/tunis-developer-jobs-SRCH_IL.0,5_IC123_KO6,15.htm?jl=1010100255164"
    expect(findJobPage(url)?.url).toBe("https://www.glassdoor.com/job-listing/j?jl=1010100255164")
  })
})

describe("other pages", () => {
  it("ignores other sites and invalid addresses", () => {
    expect(findJobPage("https://www.example.com/jobs/view/1234567890")).toBeNull()
    expect(findJobPage("not an address")).toBeNull()
  })
})
