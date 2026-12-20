import type { JobPageRef } from "~types/job"

import { runEvaluation } from "./run-evaluation"
import { startRun } from "./run-token"

export function evaluateNow(job: JobPageRef): Promise<void> {
  return runEvaluation(job, startRun())
}