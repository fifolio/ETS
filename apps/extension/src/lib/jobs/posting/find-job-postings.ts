import type { RawPosting } from "~types/job-posting"

const SCRIPTS = 'script[type="application/ld+json"]'

function isRecord(value: unknown): value is RawPosting {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function flatten(value: unknown): RawPosting[] {
  if (Array.isArray(value)) return value.flatMap(flatten)
  if (!isRecord(value)) return []
  return [value, ...flatten(value["@graph"])]
}

function isJobPosting(node: RawPosting): boolean {
  const type = node["@type"]
  const types = Array.isArray(type) ? type : [type]
  return types.some((entry) => typeof entry === "string" && entry.toLowerCase().endsWith("jobposting"))
}

/** Every schema.org JobPosting the page publishes. */
export function findJobPostings(root: ParentNode): RawPosting[] {
  const found: RawPosting[] = []
  for (const script of root.querySelectorAll(SCRIPTS)) {
    try {
      found.push(...flatten(JSON.parse(script.textContent ?? "")).filter(isJobPosting))
    } catch {
      // A script that is not valid JSON is skipped.
    }
  }
  return found
}
