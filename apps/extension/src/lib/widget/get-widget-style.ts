import { WIDGET_CSS } from "./widget-css"

/** The widget's styles, placed inside its shadow root so the site's CSS can't touch them. */
export function getWidgetStyle(): HTMLStyleElement {
  const style = document.createElement("style")
  style.textContent = WIDGET_CSS
  return style
}
