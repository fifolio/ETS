import { findJobPage } from "~lib/jobs/find-job-page"
import type { JobPageRef } from "~types/job"

export function isJobCurrent(job: JobPageRef): boolean {
  return findJobPage(window.location.href, document)?.url === job.url
}