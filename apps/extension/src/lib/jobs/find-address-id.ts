import type { BoardDefinition } from "~types/board"

import { addressPattern } from "./address-pattern"

/** The job id written in the address, or null when the address does not identify a job. */
export function findAddressId(board: BoardDefinition, url: URL): string | null {
  if (!board.address || board.identity === "content") return null
  const match = addressPattern(board.address).exec(`${url.pathname}${url.search}${url.hash}`)
  return match?.slice(1).find((group) => Boolean(group)) ?? null
}
