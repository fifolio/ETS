import type { PreferencesPatch } from "~types/preferences"

export interface PreferenceControlProps {
  disabled: boolean
  onSave: (patch: PreferencesPatch) => void
}