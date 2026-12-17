export type BackgroundRequest = { type: "api-health" }

export type BackgroundResponse<T> = { ok: true; data: T } | { ok: false; error: string }

export interface ApiHealthData {
  reachable: boolean
  status: number
}

/** Sent by the background worker to the page. */
export type ContentCommand = { type: "toggle-dialog" }