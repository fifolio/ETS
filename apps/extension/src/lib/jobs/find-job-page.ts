import type { JobPageRef, ParsedJob } from "~types/job"

import { findBoard } from "./detect-board"
import { parseBoardPage } from "./parse-board-page"
import { parseGlassdoor } from "./parse-glassdoor"
import { parseIndeed } from "./parse-indeed"
import { parseLinkedin } from "./parse-linkedin"

type Parser = (url: URL, root?: ParentNode) => ParsedJob | null

/** Boards with their own rules. Every other board uses the generic reader. */
const CUSTOM_PARSERS: Record<string, Parser> = {
  linkedin: parseLinkedin,
  indeed: parseIndeed,
  glassdoor: parseGlassdoor
}

/** The job this address shows, or null when it isn't a job page. */
export function findJobPage(href: string, root?: ParentNode): JobPageRef | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  const board = findBoard(url.hostname, url.pathname)
  if (!board) return null
  const parser = CUSTOM_PARSERS[board.id]
  const parsed = parser ? parser(url, root) : parseBoardPage(board, url, root)
  return parsed ? { board: board.id, jobId: parsed.jobId, url: parsed.url } : null
}
