import type { JobSelectors } from "~types/job"

export type BoardStatus = "verified" | "unverified"

export interface BoardDefinition {
  id: string
  name: string
  status: BoardStatus
  /** "example.com" (https, every subdomain), "http://example.com", or "example.com/path". */
  hosts: string[]
  /** Regex source for the job address (path + query + hash). The first capture group is the job id. */
  address?: string
  /** "content": the address does not identify the job (the page changes without it). */
  identity?: "address" | "content"
  /** An address without an id is not a job page. Skips the JobPosting and content fallbacks. */
  strictAddress?: boolean
  keepParams?: string[]
  keepHash?: boolean
  /** The address stored for a job, with {id}: "/job/{id}". Keeps one address per job on every route. */
  canonical?: string
  /** Selectors tried first. When none matches, the JobPosting data is used (never the page text). */
  selectors?: JobSelectors
}
