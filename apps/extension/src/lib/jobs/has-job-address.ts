import { findAddressId } from "./find-address-id"
import { getBoard } from "./detect-board"

/** Does this address name a job of the board? */
export function hasJobAddress(boardId: string, href: string): boolean {
  const board = getBoard(boardId)
  if (!board) return false
  try {
    return findAddressId(board, new URL(href)) !== null
  } catch {
    return false
  }
}
