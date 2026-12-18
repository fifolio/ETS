import type { InstallInfo } from "~types/auth"

import { detectBrowser } from "./detect-browser"
import { detectOs } from "./detect-os"
import { getInstallId } from "./get-install-id"

export async function buildInstallInfo(): Promise<InstallInfo> {
  const userAgent = navigator.userAgent
  const browser = detectBrowser(userAgent)
  return {
    install_id: await getInstallId(),
    browser: browser.name,
    browser_version: browser.version,
    os: detectOs(userAgent),
    extension_version: chrome.runtime.getManifest().version
  }
}