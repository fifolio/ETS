// @vitest-environment happy-dom
import { describe, expect, it } from "vitest"

import { buildOutline } from "~lib/lab/build-outline"
import { scanPage } from "~lib/lab/scan-page"

const page = (title: string, description: string) => `
  <nav><a href="/jobs">Jobs</a></nav>
  <main>
    <h1 class="job-title">${title}</h1>
    <div id="job-details"><p>${description}</p></div>
  </main>`

function scan(html: string) {
  document.body.innerHTML = html
  return scanPage(document.body)
}

describe("buildOutline", () => {
  it("keeps what changed between two jobs and drops what did not", () => {
    const first = scan(page("Chef", "Cook food all day."))
    const second = scan(page("Accountant", "Keep the books."))
    const { text } = buildOutline(document.body, second, first)

    expect(text).toContain('class="job-title"')
    expect(text).toContain('now "Accountant" was "Chef"')
    expect(text).toContain('id="job-details"')
    expect(text).not.toContain("<nav")
  })

  it("returns nothing when the two pages are the same", () => {
    const first = scan(page("Chef", "Cook."))
    const second = scan(page("Chef", "Cook."))
    const outline = buildOutline(document.body, second, first)

    expect(outline.text).toBe("")
    expect(outline.changedCount).toBe(0)
  })

  it("folds long runs of similar siblings", () => {
    const items = (prefix: string) =>
      Array.from({ length: 6 }, (_, i) => `<li>${prefix} ${i}</li>`).join("")
    const first = scan(`<ul>${items("old")}</ul>`)
    const second = scan(`<ul>${items("new")}</ul>`)
    const { text } = buildOutline(document.body, second, first)

    expect(text).toContain("... 3 more like li.")
  })
})