import { JOB_SELECTORS } from "~constants/job-selectors"
import type { JobBoardId } from "~types/job"

/** How many elements each selector matches on this page. */
export function probeSelectors(board: JobBoardId, root: Document = document): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const [group, selectors] of Object.entries(JOB_SELECTORS[board])) {
    for (const selector of selectors) {
      counts[`${group}: ${selector}`] = root.querySelectorAll(selector).length
    }
  }
  return counts
}