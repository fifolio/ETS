export function formatTimeSaved(minutes: number): string {
  if (!Number.isFinite(minutes) || Math.round(minutes) < 1) return "0m"
  const rounded = Math.round(minutes)
  if (rounded < 60) return `-${rounded}m`
  return `-${(minutes / 60).toFixed(1)}h`
}