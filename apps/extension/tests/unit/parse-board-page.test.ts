import { beforeEach, describe, expect, it } from "vitest"

import { findJobPage } from "~lib/jobs/find-job-page"

const LONG = "You will build data pipelines, review code and work with analysts every day. ".repeat(5)

function showJob(title: string, description = LONG) {
  document.head.innerHTML = ""
  document.body.innerHTML = `<h1>${title}</h1><div>${description}</div>`
  const script = document.createElement("script")
  script.type = "application/ld+json"
  script.textContent = JSON.stringify({
    "@type": "JobPosting",
    title,
    description,
    hiringOrganization: { name: "Acme" }
  })
  document.head.appendChild(script)
}

describe("a board whose address does not identify the job (tanitjobs)", () => {
  const href = "https://www.tanitjobs.com/jobs/"

  beforeEach(() => {
    document.head.innerHTML = ""
    document.body.innerHTML = ""
  })

  it("identifies each job by its content under the same address", () => {
    showJob("Data Engineer", LONG)
    const first = findJobPage(href, document)
    showJob("Product Engineer", LONG + " Plus CAD and SolidWorks. ".repeat(3))
    const second = findJobPage(href, document)

    expect(first?.jobId).toMatch(/^content-/)
    expect(second?.jobId).toMatch(/^content-/)
    expect(second?.jobId).not.toBe(first?.jobId)
    expect(second?.url).not.toBe(first?.url)
  })

  it("gives the same id to the same job", () => {
    showJob("Data Engineer")
    const a = findJobPage(href, document)
    showJob("Data Engineer")
    expect(findJobPage(href, document)?.jobId).toBe(a?.jobId)
  })

  it("is not a job page when no job is shown", () => {
    document.body.innerHTML = "<h1>Search jobs</h1>"
    expect(findJobPage(href, document)).toBeNull()
  })
})

describe("a board whose address names the job (keejob)", () => {
  it("uses the address and does not need to read the page", () => {
    const found = findJobPage("https://www.keejob.com/offres-emploi/250422/x/")
    expect(found?.jobId).toBe("250422")
    expect(found?.url).toBe("https://www.keejob.com/offres-emploi/250422/x/")
  })

  it("reads the main text of the page when no structured data exists", async () => {
    const { readJobPage } = await import("~lib/jobs/read-job-page")
    document.head.innerHTML = ""
    document.body.innerHTML = `<h1>Auditeur</h1><main>${"Poste a pourvoir. ".repeat(30)}</main>`
    const content = readJobPage("keejob", document, "https://www.keejob.com/offres-emploi/250422/x/")
    expect(content?.title).toBe("Auditeur")
    expect(content?.matched.description).toBe("heuristic: main")
    // On an address that names no job, the same page is not read.
    expect(readJobPage("keejob", document, "https://www.keejob.com/offres-emploi/")).toBeNull()
  })
})
