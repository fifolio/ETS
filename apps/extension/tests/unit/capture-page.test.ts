import { beforeEach, describe, expect, it } from "vitest"
import { capturePage } from "~lib/capture/capture-page"
import { suggestSelector } from "~lib/capture/suggest-selector"

const LONG = "Responsibilities and requirements. ".repeat(20)

function setPage(html: string) {
  document.body.innerHTML = html
}

describe("capturePage", () => {
  beforeEach(() => setPage(""))

  it("lists the landmarks and the outline, without scripts, hidden parts and cookie banners", () => {
    setPage(`<div id="cookie-banner">Accept all cookies</div>
      <script>var secret = 1</script>
      <div hidden>Hidden text</div>
      <main><div class="card"><h1 data-automation="job-title">Data Analyst</h1><a class="company">Acme</a></div>
      <div class="body"><p>${LONG}</p></div></main>`)
    const text = capturePage(document, "https://www.bayt.com/en/saudi-arabia/jobs/data-analyst-5517371/")
    expect(text).toContain("Board: bayt")
    expect(text).toContain("First visible h1")
    expect(text).toContain("h1[data-automation=job-title]")
    expect(text).toContain("Data Analyst")
    expect(text).not.toContain("Accept all cookies")
    expect(text).not.toContain("secret")
    expect(text).not.toContain("Hidden text")
  })

  it("collapses look-alike siblings", () => {
    const items = Array.from({ length: 9 }, (_, i) => `<li class="job">Job number ${i}</li>`).join("")
    setPage(`<ul>${items}</ul>`)
    const text = capturePage(document, "https://example.com/jobs")
    expect(text).toContain("7 more like li.job")
    expect(text).not.toContain("Job number 8")
  })

  it("cuts the outline when it is too long", () => {
    setPage(`<div>${Array.from({ length: 4000 }, (_, i) => `<p class="r${"abcdefghij"[i % 10]}${"klmnopqrst"[Math.floor(i / 10) % 10]}${"uvwxyzabcd"[Math.floor(i / 100) % 10]}${"efghijklmn"[Math.floor(i / 1000)]}">${LONG}</p>`).join("")}</div>`)
    expect(capturePage(document, "https://example.com/x")).toContain("outline cut")
  })
})

describe("suggestSelector", () => {
  it("prefers a stable id, then data attributes, then classes", () => {
    setPage(`<div id="job_card"><h1 data-jb-field="title">T</h1><div class="a-b">x</div><div class="a-b">y</div></div>`)
    expect(suggestSelector(document.querySelector("#job_card")!)).toBe("#job_card")
    expect(suggestSelector(document.querySelector("h1")!)).toBe("#job_card > h1[data-jb-field='title']".replace("#job_card > ", ""))
  })

  it("adds parents until the selector is unique", () => {
    setPage(`<section id="left"><div class="box">1</div></section><section id="right"><div class="box">2</div></section>`)
    const selector = suggestSelector(document.querySelectorAll(".box")[1])
    expect(document.querySelectorAll(selector)).toHaveLength(1)
    expect(selector).toContain("#right")
  })
})
