import logo from "data-base64:../../../assets/ets-logo.svg"

import { DASHBOARD_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"

/** The ETS logo. The running light while `busy` arrives with the design in 10g. */
export function InitCircle({ busy }: { busy: boolean }) {
  const t = useTranslate()
  return (
    <button
      type="button"
      aria-label={t("ext.init.openDashboard")}
      data-busy={busy}
      onClick={() => window.open(DASHBOARD_URL, "_blank", "noopener")}
      style={{
        width: 48, height: 48, padding: 0, borderRadius: "50%", background: "#fff",
        cursor: "pointer", display: "grid", placeItems: "center",
        border: busy ? "2px dashed #888" : "2px solid #ccc"
      }}>
      <img src={logo} width={32} height={32} alt="" />
    </button>
  )
}