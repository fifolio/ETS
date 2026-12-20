import type { JobBoardId } from "~types/job"

export const BOARD_HOST_PATTERNS: Record<JobBoardId, RegExp> = {
  linkedin: /(^|\.)linkedin\.com$/,
  indeed: /(^|\.)indeed\.com$/,
  glassdoor: /(^|\.)glassdoor\.[a-z.]+$/
}