import { beforeEach, describe, expect, it } from "vitest"

import { readJobPosting } from "~lib/jobs/read-job-posting"

const LONG = "You will build and run web services, review code and work with the product team. ".repeat(5)

function posting(extra: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "Data Engineer",
    description: `<p>${LONG}</p><ul><li>Python</li><li>SQL</li></ul>`,
    hiringOrganization: { "@type": "Organization", name: "Acme" },
    jobLocation: { address: { addressLocality: "Tunis", addressCountry: "TN" } },
    employmentType: "FULL_TIME",
    ...extra
  }
}

function page(visible: string, ...data: unknown[]) {
  document.head.innerHTML = ""
  document.body.innerHTML = visible
  for (const item of data) {
    const script = document.createElement("script")
    script.type = "application/ld+json"
    script.textContent = JSON.stringify(item)
    document.head.appendChild(script)
  }
}

describe("readJobPosting", () => {
  beforeEach(() => {
    document.head.innerHTML = ""
    document.body.innerHTML = ""
  })

  it("reads title, company, details and the description as plain text", () => {
    page("<h1>Data Engineer</h1>", posting())
    const content = readJobPosting(document)
    expect(content?.title).toBe("Data Engineer")
    expect(content?.company).toBe("Acme")
    expect(content?.text).toContain("Location: Tunis, TN")
    expect(content?.text).toContain("Employment type: full time")
    expect(content?.text).toContain("- Python")
    expect(content?.text).not.toContain("<p>")
    expect(content?.matched.description).toBe("jsonld")
  })

  it("finds a posting inside @graph or an array", () => {
    page("<h1>Data Engineer</h1>", { "@graph": [{ "@type": "Organization" }, posting()] })
    expect(readJobPosting(document)?.title).toBe("Data Engineer")
    page("<h1>Data Engineer</h1>", [posting({ "@type": ["JobPosting"] })])
    expect(readJobPosting(document)?.title).toBe("Data Engineer")
  })

  it("decodes a description written as entities", () => {
    page("<h1>Data Engineer</h1>", posting({ description: `&lt;p&gt;${LONG}&lt;/p&gt;` }))
    expect(readJobPosting(document)?.text).not.toContain("<p>")
  })

  it("removes the search-engine suffix from a title", () => {
    const seo = "Senior Estate Strategist - Private Wealth job at Edward Jones in Tempe, AZ"
    page(`<h1>${seo}</h1>`, posting({ title: seo, hiringOrganization: { name: "Edward Jones" } }))
    expect(readJobPosting(document)?.title).toBe("Senior Estate Strategist - Private Wealth")
  })

  it("ignores a posting the page is not showing (a single-page app kept an old one)", () => {
    page("<h1>Another job</h1><p>Something else entirely.</p>", posting())
    expect(readJobPosting(document)).toBeNull()
  })

  it("ignores a list page that publishes several postings", () => {
    page(
      "<h1>Data Engineer</h1><h2>Cook</h2>",
      posting(),
      posting({ title: "Cook", description: `<p>${"Cook meals. ".repeat(40)}</p>` })
    )
    expect(readJobPosting(document)).toBeNull()
  })

  it("ignores a script that is not valid JSON and a posting with a short description", () => {
    page("<h1>Data Engineer</h1>", posting({ description: "short" }))
    const broken = document.createElement("script")
    broken.type = "application/ld+json"
    broken.textContent = "{ nope"
    document.head.appendChild(broken)
    expect(readJobPosting(document)).toBeNull()
  })
})
