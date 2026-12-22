import { useState } from "react"

import { usePreferencesStore } from "~stores/preferences/preferences-store"
import type { PreferencesPatch } from "~types/preferences"

export function useSavePreference() {
  const update = usePreferencesStore((state) => state.update)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function save(patch: PreferencesPatch) {
    setSaving(true)
    setFailed(false)
    setFailed(!(await update(patch)))
    setSaving(false)
  }

  return { saving, failed, save }
}