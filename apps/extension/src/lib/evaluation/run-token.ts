let current = 0

export function startRun(): number {
  current += 1
  return current
}

export function cancelRun(): void {
  current += 1
}

export function isActiveRun(runId: number): boolean {
  return runId === current
}