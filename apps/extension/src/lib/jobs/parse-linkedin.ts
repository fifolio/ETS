import type { ParsedJob } from "~types/job"

const PATH_ID = /^\/jobs\/view\/(?:[^/]*-)?(\d{6,})\/?$/
const VALID_ID = /^\d{6,}$/

/** A job view address, or a search or collection page that has a selected job. */
export function parseLinkedin(url: URL): ParsedJob | null {
  const id = PATH_ID.exec(url.pathname)?.[1] ?? url.searchParams.get("currentJobId")
  if (!id || !VALID_ID.test(id)) return null
  return { jobId: id, url: `https://www.linkedin.com/jobs/view/${id}/` }
}