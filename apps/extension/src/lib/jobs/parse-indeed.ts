import type { ParsedJob } from "~types/job"

const VALID_KEY = /^[0-9a-f]{16}$/i

/** /viewjob?jk=... or a search page with a selected job (vjk). */
export function parseIndeed(url: URL): ParsedJob | null {
  const key = url.searchParams.get("jk") ?? url.searchParams.get("vjk")
  if (!key || !VALID_KEY.test(key)) return null
  const id = key.toLowerCase()
  return { jobId: id, url: `https://${url.hostname}/viewjob?jk=${id}` }
}