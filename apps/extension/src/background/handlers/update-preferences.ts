import { PREFERENCES_KEY } from "~constants/preferences"
import { authorizedRequest } from "~lib/auth/authorized-request"
import { failure } from "~lib/messaging/failure"
import { toExtensionPreferences } from "~lib/preferences/to-extension-preferences"
import { toPatchBody } from "~lib/preferences/to-patch-body"
import { writeLocal } from "~lib/storage/local-store"
import type { BackgroundResponse } from "~types/messages"
import type { ExtensionPreferences, PreferencesDto, PreferencesPatch } from "~types/preferences"

export async function handleUpdatePreferences(
  patch: PreferencesPatch
): Promise<BackgroundResponse<ExtensionPreferences>> {
  try {
    const result = await authorizedRequest<PreferencesDto>("/preferences", {
      method: "PATCH",
      body: toPatchBody(patch)
    })
    if (result === null) return failure("logged-out")
    if (result.ok && result.data) {
      const preferences = toExtensionPreferences(result.data)
      await writeLocal(PREFERENCES_KEY, preferences)
      return { ok: true, data: preferences }
    }
    return failure("failed")
  } catch {
    return failure("unreachable")
  }
}