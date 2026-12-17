import type { BackgroundRequest, BackgroundResponse } from "~types/messages"

export async function sendToBackground<T>(request: BackgroundRequest): Promise<BackgroundResponse<T>> {
  try {
    return (await chrome.runtime.sendMessage(request)) as BackgroundResponse<T>
  } catch (error) {
    // "Extension context invalidated" after an update means the page needs a reload.
    return { ok: false, error: error instanceof Error ? error.message : "unknown" }
  }
}