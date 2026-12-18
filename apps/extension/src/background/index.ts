import type { BackgroundRequest } from "~types/messages"

import { handleToolbarClick } from "./handlers/toolbar-click"
import { routeRequest } from "./route-request"

chrome.runtime.onMessage.addListener((request: BackgroundRequest, _sender, sendResponse) => {
  routeRequest(request)
    .then(sendResponse)
    .catch(() => sendResponse({ ok: false, error: "failed" }))
  return true // keeps the channel open for the async answer
})

chrome.action.onClicked.addListener((tab) => {
  void handleToolbarClick(tab)
})