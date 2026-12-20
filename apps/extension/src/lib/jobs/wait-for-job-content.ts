import { READ_POLL_MS, READ_TIMEOUT_MS } from "~constants/job-reading"
import { sleep } from "~lib/async/sleep"
import type { JobBoardId, JobPageContent, WaitOptions } from "~types/job"

import { readJobPage } from "./read-job-page"

/**
 * Waits for a job's text to finish loading. It only accepts a text that differs from the
 * previous job's and is the same twice in a row. Returns null on a timeout or when the user
 * moved to another page.
 */
export async function waitForJobContent(
  board: JobBoardId,
  options: WaitOptions
): Promise<JobPageContent | null> {
  const deadline = Date.now() + READ_TIMEOUT_MS
  let last = ""
  while (Date.now() < deadline) {
    if (!options.isCurrent()) return null
    const content = readJobPage(board)
    if (content && content.text !== options.previousText) {
      if (content.text === last) return content
      last = content.text
    }
    await sleep(READ_POLL_MS)
  }
  return null
}