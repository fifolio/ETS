import { apiRequest } from "~lib/api/api-request"
import { getInstallId } from "~lib/install/get-install-id"
import type { ApiRequestOptions, ApiResult } from "~types/api"

import { getAccessToken } from "./get-access-token"
import { tokenCache } from "./token-cache"

/** Returns null when the user is logged out. */
export async function authorizedRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<ApiResult<T> | null> {
  const installId = await getInstallId()
  let result: ApiResult<T> | null = null
  for (let attempt = 0; attempt < 2; attempt++) {
    const token = await getAccessToken()
    if (!token) return null
    result = await apiRequest<T>(path, { ...options, token, installId })
    if (result.status !== 401) return result
    tokenCache.current = null // try once more with a fresh token
  }
  return result
}