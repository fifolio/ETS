import { MAX_JOB_TEXT_LENGTH } from "~constants/job-reading"

export function cleanJobText(raw: string): string {
  return raw
    .replace(/\u00a0/g, " ")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_JOB_TEXT_LENGTH)
}