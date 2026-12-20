import type { ParsedJob } from "~types/job"

const VALID_ID = /^\d{6,}$/

/** A listing page keeps its own address; a search page gets a stable one built from the ID. */
export function parseGlassdoor(url: URL): ParsedJob | null {
  const id = url.searchParams.get("jl")
  if (!id || !VALID_ID.test(id)) return null
  const isListing = url.pathname.toLowerCase().startsWith("/job-listing/")
  const path = isListing ? url.pathname : "/job-listing/j"
  return { jobId: id, url: `${url.origin}${path}?jl=${id}` }
}