import { PREFERENCES_KEY } from "~constants/preferences"
import { authorizedRequest } from "~lib/auth/authorized-request"
import { getSession } from "~lib/auth/session-store"
import { failure } from "~lib/messaging/failure"
import { toExtensionPreferences } from "~lib/preferences/to-extension-preferences"
import { readLocal, writeLocal } from "~lib/storage/local-store"
import type { BackgroundResponse } from "~types/messages"
import type { ExtensionPreferences, PreferencesDto } from "~types/preferences"

export async function handleLoadPreferences(): Promise<BackgroundResponse<ExtensionPreferences>> {
  if (!(await getSession())) return failure("logged-out")
  try {
    const result = await authorizedRequest<PreferencesDto>("/preferences")
    if (result === null) return failure("logged-out")
    if (result.ok && result.data) {
      const preferences = toExtensionPreferences(result.data)
      await writeLocal(PREFERENCES_KEY, preferences)
      return { ok: true, data: preferences }
    }
    if (result.status === 403) return failure("not-verified")
  } catch {
    // The API can't be reached: fall back to the saved copy.
  }
  const saved = await readLocal<ExtensionPreferences>(PREFERENCES_KEY)
  return saved ? { ok: true, data: saved } : failure("unavailable")
}