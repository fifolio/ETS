import type { JobBoardId, JobPageRef, ParsedJob } from "~types/job"

import { detectBoard } from "./detect-board"
import { parseGlassdoor } from "./parse-glassdoor"
import { parseIndeed } from "./parse-indeed"
import { parseLinkedin } from "./parse-linkedin"

const PARSERS: Record<JobBoardId, (url: URL) => ParsedJob | null> = {
  linkedin: parseLinkedin,
  indeed: parseIndeed,
  glassdoor: parseGlassdoor
}

/** The job this address shows, or null when it isn't a job page. */
export function findJobPage(href: string): JobPageRef | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  const board = detectBoard(url.hostname)
  if (!board) return null
  const parsed = PARSERS[board](url)
  return parsed ? { board, jobId: parsed.jobId, url: parsed.url } : null
}