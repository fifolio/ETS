import { MAX_CAPTURE_CHARS } from "~constants/capture"
import { findBoard } from "~lib/jobs/detect-board"
import { companyOf, titleOf } from "~lib/jobs/posting/describe-posting"
import { findJobPostings } from "~lib/jobs/posting/find-job-postings"
import { findLandmarks } from "./find-landmarks"
import { renderOutline } from "./render-outline"
import { walkPage } from "./walk-page"

function boardLines(url: URL): string[] {
  const board = findBoard(url.hostname, url.pathname)
  if (!board) return ["- Board: none matches this address"]
  return [`- Board: ${board.id} (${board.status}, identity: ${board.identity ?? "address"})`]
}

function postingLines(doc: Document): string[] {
  const postings = findJobPostings(doc)
  if (postings.length === 0) return ["- JobPosting data: none"]
  return postings.map((posting, index) => {
    const description = typeof posting.description === "string" ? posting.description.length : 0
    return `- JobPosting ${index + 1}: title "${titleOf(posting)}", company "${companyOf(posting)}", description ${description} characters`
  })
}

/** Everything useful about the page as one markdown text. */
export function capturePage(doc: Document, href: string): string {
  const url = new URL(href)
  const view = doc.defaultView
  const out: string[] = [
    "# Page capture",
    "",
    `- Address: ${href}`,
    `- Title: ${doc.title}`,
    `- Captured: ${new Date().toISOString()}`,
    `- Viewport: ${view ? `${view.innerWidth}x${view.innerHeight}` : "unknown"}`,
    ...boardLines(url),
    ...postingLines(doc),
    "",
    "## Landmarks",
    "Each chain goes from the element up to the page. Format: label [text length] → suggested selector."
  ]
  for (const landmark of findLandmarks(doc)) {
    out.push("", `### ${landmark.title}`)
    for (const step of landmark.chain) out.push(`- ${step.label} [${step.textLength}] → \`${step.selector}\``)
  }
  out.push("", "## Outline", "Format: element [visible text length] \"start of its own text\". Look-alike siblings are collapsed.", "", "```")
  const tree = doc.body ? walkPage(doc.body) : null
  if (tree) out.push(renderOutline(tree, MAX_CAPTURE_CHARS).text)
  else out.push("(the page has no visible text)")
  out.push("```")
  return out.join("\n")
}
