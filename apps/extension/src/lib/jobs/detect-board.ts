import { JOB_BOARDS } from "~constants/job-boards"
import type { BoardDefinition } from "~types/board"
import type { JobBoardId } from "~types/job"

import { hostMatches } from "./host-matches"

export function findBoard(hostname: string, pathname = ""): BoardDefinition | null {
  const host = hostname.toLowerCase()
  return JOB_BOARDS.find((board) => board.hosts.some((entry) => hostMatches(entry, host, pathname))) ?? null
}

export function detectBoard(hostname: string, pathname = ""): JobBoardId | null {
  return findBoard(hostname, pathname)?.id ?? null
}

export function getBoard(id: JobBoardId): BoardDefinition | null {
  return JOB_BOARDS.find((board) => board.id === id) ?? null
}
