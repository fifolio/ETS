import { apiRequest } from "~lib/api/api-request"
import type { ApiHealthData, BackgroundResponse } from "~types/messages"

export async function handleApiHealth(): Promise<BackgroundResponse<ApiHealthData>> {
  try {
    const result = await apiRequest<unknown>("/health")
    return { ok: true, data: { reachable: result.ok, status: result.status } }
  } catch {
    return { ok: true, data: { reachable: false, status: 0 } }
  }
}