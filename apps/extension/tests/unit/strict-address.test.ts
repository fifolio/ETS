import { beforeEach, describe, expect, it } from "vitest"

import { findJobPage } from "~lib/jobs/find-job-page"

const LONG = "You will build a web shop and manage a 3D printing workshop every day. ".repeat(8)
const JOB = "https://hi-talents.com/en/internships/projet-de-fin-detudes-2027-replica-platform"

// Hi Talents leaves the last job's JobPosting data in the page header after you go back to the list.
function leaveStaleJobData() {
  document.head.innerHTML = ""
  const script = document.createElement("script")
  script.type = "application/ld+json"
  script.textContent = JSON.stringify({
    "@type": "JobPosting",
    title: "Projet de fin d'etudes 2027",
    description: LONG,
    hiringOrganization: { name: "Replica 3D Fabrication" }
  })
  document.head.appendChild(script)
}

describe("a board whose address always carries the job id (hi-talents)", () => {
  beforeEach(() => {
    // The first card of the list is the job the user just left, so its title is on the page.
    document.body.innerHTML = `<h1>Internships</h1><div>13,812 results</div><a><h3>Projet de fin d'etudes 2027</h3><p>${LONG}</p></a>`
    leaveStaleJobData()
  })

  it("reads no job on the list page even when old job data is in the header", () => {
    expect(findJobPage("https://hi-talents.com/en/internships", document)).toBeNull()
    expect(findJobPage("https://hi-talents.com/en/internships?page=2", document)).toBeNull()
  })

  it("reads no job on a category page", () => {
    expect(findJobPage("https://hi-talents.com/en/internships/categories/data", document)).toBeNull()
  })

  it("identifies a job by its address, with or without the language prefix", () => {
    expect(findJobPage(JOB, document)?.jobId).toBe("projet-de-fin-detudes-2027-replica-platform")
    expect(findJobPage("https://hi-talents.com/internships/some-job", document)?.jobId).toBe("some-job")
  })
})