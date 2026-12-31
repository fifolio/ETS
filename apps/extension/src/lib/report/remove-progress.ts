import type { ReportProgressMap } from "~types/report"

export function removeProgress(map: ReportProgressMap, key: string): ReportProgressMap {
  const { [key]: _removed, ...rest } = map
  return rest
}
