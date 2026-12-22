import { DIALOG_CSS } from "./dialog-css"

/** The dialog's styles, placed inside its shadow root so the site's CSS can't touch them. */
export function getDialogStyle(): HTMLStyleElement {
  const style = document.createElement("style")
  style.textContent = DIALOG_CSS
  return style
}
