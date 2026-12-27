import { JOB_SELECTORS } from "~constants/job-selectors"
import type { JobBoardId } from "~types/job"

import { findJobPostings } from "./posting/find-job-postings"

/** How many elements each selector matches on this page, and what structured data it has. */
export function probeSelectors(board: JobBoardId, root: Document = document): Record<string, number> {
  const counts: Record<string, number> = {
    "json-ld: scripts": root.querySelectorAll('script[type="application/ld+json"]').length,
    "json-ld: job postings": findJobPostings(root).length
  }
  for (const [group, selectors] of Object.entries(JOB_SELECTORS[board] ?? {})) {
    for (const selector of selectors) {
      counts[`${group}: ${selector}`] = root.querySelectorAll(selector).length
    }
  }
  return counts
}
