import type { NodeMap } from "~types/lab"

/** True when the element exists now and its text differs from (or is missing in) the first job. */
export function isChanged(path: string, current: NodeMap, previous: NodeMap): boolean {
  const record = current.get(path)
  return record !== undefined && previous.get(path)?.hash !== record.hash
}