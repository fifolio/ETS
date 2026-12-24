import type { PreferencesPatch } from "~types/preferences"

export interface DialogState {
  open: boolean
}

export interface DialogActions {
  show: () => void
  toggle: () => void
  close: () => void
}

export interface PreferenceControlProps {
  disabled: boolean
  onSave: (patch: PreferencesPatch) => void
}