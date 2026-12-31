import type { BoardDefinition } from "~types/board"
import type { ParsedJob } from "~types/job"

import { canonicalAddress } from "./canonical-address"
import { findAddressId } from "./find-address-id"
import { fingerprintText } from "./fingerprint-text"
import { readJobPage } from "./read-job-page"

/**
 * The job a page shows. The address names it when it carries an id. Otherwise, or when the
 * board is marked "content", the job is identified by its text, like Glassdoor's search page.
 * A "strictAddress" board has no such fallback: no id in the address means no job.
 */
export function parseBoardPage(board: BoardDefinition, url: URL, root?: ParentNode): ParsedJob | null {
  const id = findAddressId(board, url)
  if (id) return { jobId: id, url: canonicalAddress(board, url, id) }
  if (board.strictAddress) return null
  if (!root) return null

  const content = readJobPage(board.id, root, url.href)
  if (!content) return null
  const fingerprint = fingerprintText(content.text)
  return { jobId: `content-${fingerprint}`, url: `${url.origin}${url.pathname}?etsJob=${fingerprint}` }
}
