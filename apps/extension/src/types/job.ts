export type JobBoardId = string

export interface ParsedJob {
  jobId: string
  /** The stable address that identifies the job. */
  url: string
}

export interface JobPageRef extends ParsedJob {
  board: JobBoardId
}

export interface JobSelectors {
  title: readonly string[]
  company: readonly string[]
  description: readonly string[]
}

export interface TextMatch {
  selector: string
  text: string
}

export interface JobPageContent {
  title: string
  company: string
  /** What is sent to the API: title, company and description. */
  text: string
  matched: { title: string; company: string; description: string }
}

export interface WaitOptions {
  /** The text of the job that was shown before, so it isn't mistaken for the new one. */
  previousText: string
  /** Returns false when the user has moved to another page: the wait stops. */
  isCurrent: () => boolean
}

export interface ReadSnapshot {
  href: string
  fingerprint: string
}

export type ReadComparison = "first" | "address" | "content" | "reload" | "same"