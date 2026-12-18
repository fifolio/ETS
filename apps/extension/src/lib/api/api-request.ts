import { API_TIMEOUT_MS } from "~constants/api"
import { API_URL } from "~constants/env"
import type { ApiRequestOptions, ApiResult } from "~types/api"

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<ApiResult<T>> {
  const headers: Record<string, string> = { Accept: "application/json" }
  if (options.body !== undefined) headers["Content-Type"] = "application/json"
  if (options.token) headers.Authorization = `Bearer ${options.token}`
  if (options.installId) headers["X-ETS-Install-Id"] = options.installId
  if (options.sessionSecret) headers["X-ETS-Session"] = options.sessionSecret

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: AbortSignal.timeout(API_TIMEOUT_MS)
  })

  let data: T | null = null
  try {
    data = (await response.json()) as T
  } catch {
    // An empty or non-JSON body is fine.
  }
  return { status: response.status, ok: response.ok, data }
}