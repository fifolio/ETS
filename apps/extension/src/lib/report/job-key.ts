/** One key per job page, the same before and after a reload. */
export function jobKey(boardId: string, jobId: string): string {
  return `${boardId}:${jobId}`
}
