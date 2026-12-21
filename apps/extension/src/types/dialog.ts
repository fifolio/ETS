export interface DialogState {
  open: boolean
}

export interface DialogActions {
  show: () => void
  toggle: () => void
  close: () => void
}