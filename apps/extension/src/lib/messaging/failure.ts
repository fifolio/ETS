export function failure(error: string): { ok: false; error: string } {
  return { ok: false, error }
}