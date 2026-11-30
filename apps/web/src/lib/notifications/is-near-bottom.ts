import type { ScrollMetrics } from "@/types/notifications";

/** True when the list is scrolled to (nearly) its end, so the next page should load. */
export function isNearBottom({ scrollTop, clientHeight, scrollHeight }: ScrollMetrics, threshold = 48): boolean {
  return scrollHeight - scrollTop - clientHeight <= threshold;
}