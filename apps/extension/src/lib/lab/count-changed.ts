import type { NodeMap } from "~types/lab"

export function countChanged(current: NodeMap, previous: NodeMap): number {
  let count = 0
  for (const [path, record] of current) {
    if (previous.get(path)?.hash !== record.hash) count++
  }
  return count
}