import type { BoardDefinition } from "~types/board"

/** The job's address without tracking parameters. */
export function canonicalAddress(board: BoardDefinition, url: URL, id: string): string {
  if (board.canonical) return `${url.origin}${board.canonical.replace("{id}", id)}`
  const params = new URLSearchParams()
  for (const name of board.keepParams ?? []) {
    const value = url.searchParams.get(name)
    if (value) params.set(name, value)
  }
  const query = params.toString()
  return `${url.origin}${url.pathname}${query ? `?${query}` : ""}${board.keepHash ? url.hash : ""}`
}
