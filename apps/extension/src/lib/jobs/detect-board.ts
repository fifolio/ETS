import { BOARD_HOST_PATTERNS } from "~constants/job-boards"
import type { JobBoardId } from "~types/job"

export function detectBoard(hostname: string): JobBoardId | null {
  const host = hostname.toLowerCase()
  const boards = Object.keys(BOARD_HOST_PATTERNS) as JobBoardId[]
  return boards.find((board) => BOARD_HOST_PATTERNS[board].test(host)) ?? null
}