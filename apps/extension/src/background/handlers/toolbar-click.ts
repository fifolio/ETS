import { DASHBOARD_URL } from "~constants/env"
import type { ContentCommand } from "~types/messages"

/** Opens the dialog on the current page, or the web app where the extension can't run. */
export async function handleToolbarClick(tab: chrome.tabs.Tab): Promise<void> {
  if (tab.id === undefined) return
  const command: ContentCommand = { type: "toggle-dialog" }
  try {
    await chrome.tabs.sendMessage(tab.id, command)
  } catch {
    // No content script on this page (or the tab predates an extension reload).
    await chrome.tabs.create({ url: DASHBOARD_URL })
  }
}