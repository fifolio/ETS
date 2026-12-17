import { create } from "zustand"

import type { DialogActions, DialogState } from "~types/dialog"

export const useDialogStore = create<DialogState & DialogActions>((set) => ({
  open: false,
  toggle: () => set((state) => ({ open: !state.open })),
  close: () => set({ open: false })
}))