import type { JobPosting } from "~types/job-posting"

import { squash, visibleText } from "../visible-text"

const ANCHOR_LENGTH = 60

/**
 * The posting the page is showing. A single-page app can leave an old posting in the page,
 * and a list page can publish many. A posting counts only when its title or the start of its
 * description is visible, and only when exactly one does.
 */
export function pickDisplayed(postings: JobPosting[], root: ParentNode): JobPosting | null {
  if (postings.length === 0) return null
  const page = visibleText(root)
  const shown = postings.filter(
    (posting) =>
      page.includes(squash(posting.title)) ||
      page.includes(squash(posting.description).slice(0, ANCHOR_LENGTH))
  )
  return shown.length === 1 ? shown[0] : null
}
