export interface DialogState {
  open: boolean
}

export interface DialogActions {
  toggle: () => void
  close: () => void
}