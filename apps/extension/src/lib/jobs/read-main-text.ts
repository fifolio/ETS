import {
  MAX_TITLE_LENGTH,
  MIN_BODY_LENGTH,
  MIN_DESCRIPTION_LENGTH
} from "~constants/job-reading"
import type { JobPageContent } from "~types/job"

import { cleanJobText } from "./clean-job-text"
import { composeJobText } from "./compose-job-text"
import { firstMatch } from "./first-match"
import { toSingleLine } from "./to-single-line"

const CONTAINERS = ["[itemprop='description']", "article", "main", "[role='main']"]

/** Last resort for a page that is known to be a job: the main text of the page. */
export function readMainText(root: ParentNode): JobPageContent | null {
  const description =
    firstMatch(root, CONTAINERS, MIN_DESCRIPTION_LENGTH) ?? firstMatch(root, ["body"], MIN_BODY_LENGTH)
  if (!description) return null

  const heading = firstMatch(root, ["h1"])
  const title = toSingleLine(heading?.text ?? "").slice(0, MAX_TITLE_LENGTH)
  return {
    title,
    company: "",
    text: composeJobText(title, "", cleanJobText(description.text)),
    matched: { title: heading ? "h1" : "", company: "", description: `heuristic: ${description.selector}` }
  }
}
