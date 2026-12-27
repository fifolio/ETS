import { MAX_TITLE_LENGTH, MIN_DESCRIPTION_LENGTH } from "~constants/job-reading"
import type { JobPageContent } from "~types/job"
import type { JobPosting } from "~types/job-posting"

import { cleanJobText } from "./clean-job-text"
import { composeJobText } from "./compose-job-text"
import { companyOf, describePosting, titleOf } from "./posting/describe-posting"
import { findJobPostings } from "./posting/find-job-postings"
import { pickDisplayed } from "./posting/pick-displayed"
import { stripSeoSuffix } from "./posting/strip-seo-suffix"
import { toPlainText } from "./posting/to-plain-text"
import { toSingleLine } from "./to-single-line"

const FROM_POSTING = "jsonld"

/** Reads the job from the schema.org JobPosting data many boards publish. */
export function readJobPosting(root: ParentNode): JobPageContent | null {
  const postings: JobPosting[] = findJobPostings(root)
    .map((raw) => ({
      title: toSingleLine(titleOf(raw)),
      company: toSingleLine(companyOf(raw)),
      description: typeof raw.description === "string" ? toPlainText(raw.description).trim() : "",
      details: describePosting(raw)
    }))
    .filter((posting) => posting.title && posting.description.length >= MIN_DESCRIPTION_LENGTH)

  const posting = pickDisplayed(postings, root)
  if (!posting) return null

  const title = stripSeoSuffix(posting.title, posting.company).slice(0, MAX_TITLE_LENGTH)
  const body = [...posting.details, ...(posting.details.length > 0 ? [""] : []), posting.description]
  return {
    title,
    company: posting.company,
    text: composeJobText(title, posting.company, cleanJobText(body.join("\n"))),
    matched: { title: FROM_POSTING, company: FROM_POSTING, description: FROM_POSTING }
  }
}
