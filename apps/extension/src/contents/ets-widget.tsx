import logo from "data-base64:../../assets/ets-logo.svg"
import type { PlasmoCSConfig } from "plasmo"
import { useEffect } from "react"

import { DASHBOARD_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { usePreferencesStore } from "~stores/preferences/preferences-store"
import { useWidgetStore } from "~stores/widget/widget-store"

export const config: PlasmoCSConfig = {
  matches: ["https://*.linkedin.com/*", "https://*.indeed.com/*", "https://*.glassdoor.com/*"]
}

export default function EtsWidget() {
  const t = useTranslate()
  const busy = useWidgetStore((state) => state.busy)
  const setBusy = useWidgetStore((state) => state.setBusy)
  const setPhase = useWidgetStore((state) => state.setPhase)
  const loadPreferences = usePreferencesStore((state) => state.load)

  useEffect(() => {
    void loadPreferences().then(() => {
      setBusy(false)
      setPhase("ready")
    })
  }, [loadPreferences, setBusy, setPhase])

  return (
    <button
      type="button"
      aria-label={t("ext.init.openDashboard")}
      onClick={() => window.open(DASHBOARD_URL, "_blank", "noopener")}
      style={{
        position: "fixed", left: 16, bottom: 16, zIndex: 2147483647,
        width: 48, height: 48, padding: 0, borderRadius: "50%",
        background: "#fff", cursor: "pointer", display: "grid", placeItems: "center",
        border: busy ? "2px dashed #888" : "2px solid #ccc"
      }}>
      <img src={logo} width={32} height={32} alt="" />
    </button>
  )
}