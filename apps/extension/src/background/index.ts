import type { BackgroundRequest } from "~types/messages"

import { handleApiHealth } from "./handlers/api-health"
import { handleToolbarClick } from "./handlers/toolbar-click"

chrome.runtime.onMessage.addListener((request: BackgroundRequest, _sender, sendResponse) => {
  if (request.type === "api-health") {
    void handleApiHealth().then(sendResponse)
    return true // keeps the channel open for the async answer
  }
  return false
})

chrome.action.onClicked.addListener((tab) => {
  void handleToolbarClick(tab)
})