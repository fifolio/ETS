import { JOB_SELECTORS } from "~constants/job-selectors"
import type { JobBoardId, JobPageContent, JobSelectors } from "~types/job"

import { getBoard } from "./detect-board"
import { hasJobAddress } from "./has-job-address"
import { readJobPosting } from "./read-job-posting"
import { readMainText } from "./read-main-text"
import { composeParts, readSelectorParts, readWithSelectors } from "./read-with-selectors"

/** Selectors first. A missing title or company is taken from the JobPosting data, if the page has it. */
function readWithBoardSelectors(selectors: JobSelectors, root: ParentNode): JobPageContent | null {
  const parts = readSelectorParts(selectors, root)
  if (!parts) return readJobPosting(root)
  if (parts.title && parts.company) return composeParts(parts)

  const posting = readJobPosting(root)
  if (!posting) return composeParts(parts)
  return composeParts({
    ...parts,
    title: parts.title || posting.title,
    company: parts.company || posting.company,
    matched: {
      title: parts.title ? parts.matched.title : posting.matched.title,
      company: parts.company ? parts.matched.company : posting.company ? posting.matched.company : "",
      description: parts.matched.description
    }
  })
}

/**
 * Boards tuned by hand (JOB_SELECTORS) are read with their selectors alone. A board with
 * selectors in the registry tries them, then its JobPosting data. Any other board is read
 * from its JobPosting data and, only when the address names a job, the main text of the page.
 */
export function readJobPage(
  board: JobBoardId,
  root: ParentNode = document,
  href: string = window.location.href
): JobPageContent | null {
  const tuned = JOB_SELECTORS[board]
  if (tuned) return readWithSelectors(tuned, root)

  const selectors = getBoard(board)?.selectors
  if (selectors) return readWithBoardSelectors(selectors, root)

  return readJobPosting(root) ?? (hasJobAddress(board, href) ? readMainText(root) : null)
}
