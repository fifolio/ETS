import { useEffect, useState } from "react"

import { URL_POLL_MS } from "~constants/job-reading"
import { findJobPage } from "~lib/jobs/find-job-page"
import { sameJob } from "~lib/jobs/same-job"
import type { JobPageRef } from "~types/job"

export function useCurrentJob(): JobPageRef | null {
  const [job, setJob] = useState<JobPageRef | null>(() =>
    findJobPage(window.location.href, document)
  )

  useEffect(() => {
    const check = () =>
      setJob((previous) => {
        const next = findJobPage(window.location.href, document)
        return sameJob(previous, next) ? previous : next
      })
    const timer = window.setInterval(check, URL_POLL_MS)
    window.addEventListener("popstate", check)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("popstate", check)
    }
  }, [])

  return job
}