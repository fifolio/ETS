import { WEB_URL } from "~constants/env"

export function openWebPage(path: string): void {
  window.open(new URL(path, WEB_URL).toString(), "_blank", "noopener")
}