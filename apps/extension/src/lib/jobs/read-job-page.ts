import { MAX_TITLE_LENGTH, MIN_DESCRIPTION_LENGTH } from "~constants/job-reading"
import { JOB_SELECTORS } from "~constants/job-selectors"
import type { JobBoardId, JobPageContent } from "~types/job"

import { cleanJobText } from "./clean-job-text"
import { composeJobText } from "./compose-job-text"
import { firstMatch } from "./first-match"
import { toSingleLine } from "./to-single-line"

export function readJobPage(board: JobBoardId, root: ParentNode = document): JobPageContent | null {
  const selectors = JOB_SELECTORS[board]
  const description = firstMatch(root, selectors.description, MIN_DESCRIPTION_LENGTH)
  if (!description) return null

  const title = firstMatch(root, selectors.title)
  const company = firstMatch(root, selectors.company)
  const titleText = toSingleLine(title?.text ?? "").slice(0, MAX_TITLE_LENGTH)
  const companyText = toSingleLine(company?.text ?? "")

  return {
    title: titleText,
    company: companyText,
    text: composeJobText(titleText, companyText, cleanJobText(description.text)),
    matched: {
      title: title?.selector ?? "",
      company: company?.selector ?? "",
      description: description.selector
    }
  }
}