import { MAX_TITLE_LENGTH, MIN_DESCRIPTION_LENGTH } from "~constants/job-reading"
import type { JobPageContent, JobSelectors } from "~types/job"

import { cleanJobText } from "./clean-job-text"
import { composeJobText } from "./compose-job-text"
import { firstMatch } from "./first-match"
import { toSingleLine } from "./to-single-line"

export interface SelectorParts {
  title: string
  company: string
  description: string
  matched: JobPageContent["matched"]
}

/** What the selectors find on the page, before it is put together. */
export function readSelectorParts(selectors: JobSelectors, root: ParentNode): SelectorParts | null {
  const description = firstMatch(root, selectors.description, MIN_DESCRIPTION_LENGTH)
  if (!description) return null

  const title = firstMatch(root, selectors.title)
  const company = firstMatch(root, selectors.company)
  return {
    title: toSingleLine(title?.text ?? "").slice(0, MAX_TITLE_LENGTH),
    company: toSingleLine(company?.text ?? "").replace(/\s*[-–—·|]+$/, ""),
    description: description.text,
    matched: {
      title: title?.selector ?? "",
      company: company?.selector ?? "",
      description: description.selector
    }
  }
}

export function composeParts(parts: SelectorParts): JobPageContent {
  return {
    title: parts.title,
    company: parts.company,
    text: composeJobText(parts.title, parts.company, cleanJobText(parts.description)),
    matched: parts.matched
  }
}

export function readWithSelectors(selectors: JobSelectors, root: ParentNode): JobPageContent | null {
  const parts = readSelectorParts(selectors, root)
  return parts && composeParts(parts)
}
