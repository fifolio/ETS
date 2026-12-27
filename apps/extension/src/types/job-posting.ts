export type RawPosting = Record<string, unknown>

export interface JobPosting {
  title: string
  company: string
  description: string
  details: string[]
}
