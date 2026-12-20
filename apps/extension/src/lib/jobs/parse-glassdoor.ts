import type { ParsedJob } from "~types/job"

import { readJobPage } from "./read-job-page"

const VALID_ID = /^\d{6,}$/

function findDisplayedJob(url: URL, root: ParentNode): ParsedJob | null {
  const content = readJobPage("glassdoor", root)
  if (!content) return null

  let first = 2166136261
  let second = 5381
  for (let index = 0; index < content.text.length; index += 1) {
    const code = content.text.charCodeAt(index)
    first = Math.imul(first ^ code, 16777619)
    second = Math.imul(second, 33) ^ code
  }
  const fingerprint = `${(first >>> 0).toString(16)}${(second >>> 0).toString(16)}`

  return {
    jobId: `content-${fingerprint}`,
    url: `${url.origin}${url.pathname}?etsJob=${fingerprint}`
  }
}

function getId(url: URL): string | null {
  const id = url.searchParams.get("jl") ?? url.searchParams.get("jobListingId")
  return id && VALID_ID.test(id) ? id : null
}

function findJobInDocument(url: URL, root: ParentNode): ParsedJob | null {
  const selectedSelectors = [
    "[aria-selected='true']",
    "[aria-current='true']",
    "[data-test*='selected']",
    "[class*='selected']",
    "[class*='active']"
  ]

  const candidates: HTMLAnchorElement[] = []
  for (const selector of selectedSelectors) {
    for (const element of root.querySelectorAll(selector)) {
      const anchor = element.matches("a[href]")
        ? (element as HTMLAnchorElement)
        : element.querySelector<HTMLAnchorElement>("a[href]")
      if (anchor) candidates.push(anchor)
    }
  }
  for (const anchor of root.querySelectorAll("a[href]")) {
    candidates.push(anchor as HTMLAnchorElement)
  }

  for (const anchor of candidates) {
    const href = anchor.getAttribute("href")
    if (!href) continue
    let listing: URL
    try {
      listing = new URL(href, url.origin)
    } catch {
      continue
    }
    const id = getId(listing)
    if (!id) continue
    return {
      jobId: id,
      url: `${url.origin}/job-listing/j?jl=${id}`
    }
  }

  for (const element of root.querySelectorAll(
    "[data-job-id], [data-joblisting-id], [data-job-listing-id]"
  )) {
    const id =
      element.getAttribute("data-job-id") ??
      element.getAttribute("data-joblisting-id") ??
      element.getAttribute("data-job-listing-id")
    if (id && VALID_ID.test(id)) {
      return { jobId: id, url: `${url.origin}/job-listing/j?jl=${id}` }
    }
  }

  for (const script of root.querySelectorAll("script")) {
    const match =
      /["']?(?:jl|jobListingId)["']?\s*[:=]\s*["']?(\d{6,})/.exec(script.textContent ?? "")
    if (match) {
      return {
        jobId: match[1],
        url: `${url.origin}/job-listing/j?jl=${match[1]}`
      }
    }
  }

  return null
}

/** Search pages fingerprint the displayed details when Glassdoor keeps the same address. */
export function parseGlassdoor(url: URL, root?: ParentNode): ParsedJob | null {
  const isSearchPage = url.pathname.toLowerCase().startsWith("/job/")
  if (isSearchPage && root) {
    const displayed = findDisplayedJob(url, root)
    if (displayed) return displayed

    const selected = findJobInDocument(url, root)
    if (selected) return selected
  }

  const id = getId(url)
  if (!id) {
    if (!root || !isSearchPage) return null
    return findJobInDocument(url, root)
  }
  const isListing = url.pathname.toLowerCase().startsWith("/job-listing/")
  const path = isListing ? url.pathname : "/job-listing/j"
  return { jobId: id, url: `${url.origin}${path}?jl=${id}` }
}