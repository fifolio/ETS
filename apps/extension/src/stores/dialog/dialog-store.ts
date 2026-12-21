import { create } from "zustand"

import type { DialogActions, DialogState } from "~types/dialog"

export const useDialogStore = create<DialogState & DialogActions>((set) => ({
  open: false,
  show: () => set({ open: true }),
  toggle: () => set((state) => ({ open: !state.open })),
  close: () => set({ open: false })
}))