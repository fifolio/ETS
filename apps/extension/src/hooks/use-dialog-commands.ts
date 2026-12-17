import { useEffect } from "react"

import { useDialogStore } from "~stores/dialog/dialog-store"
import type { ContentCommand } from "~types/messages"

/** Opens or closes the dialog when the toolbar icon is clicked. */
export function useDialogCommands(): void {
  const toggle = useDialogStore((state) => state.toggle)

  useEffect(() => {
    const listener = (command: ContentCommand) => {
      if (command.type === "toggle-dialog") toggle()
    }
    chrome.runtime.onMessage.addListener(listener)
    return () => chrome.runtime.onMessage.removeListener(listener)
  }, [toggle])
}