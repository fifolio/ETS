import { DASHBOARD_URL, SETTINGS_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"
import { usePreferencesStore } from "~stores/preferences/preferences-store"

export function AccountPanel() {
  const t = useTranslate()
  const email = useAuthStore((state) => state.email)
  const registered = useAuthStore((state) => state.registered)
  const busy = useAuthStore((state) => state.busy)
  const logout = useAuthStore((state) => state.logout)
  const autoEvaluate = usePreferencesStore((state) => state.autoEvaluate)

  return (
    <div className="ets-panel">
      <div className="ets-account">
        <span className="ets-avatar" aria-hidden="true">
          {(email ?? "?").charAt(0)}
        </span>
        <span className="ets-account__text">{t("ext.account.loggedInAs", { email })}</span>
      </div>
      {!registered && (
        <p className="ets-alert ets-alert--warn" role="alert">
          {t("ext.account.notRegistered")}
        </p>
      )}
      <div className="ets-row">
        <span>
          {t("ext.account.mode", {
            mode: t(autoEvaluate ? "ext.account.modeAuto" : "ext.account.modeManual")
          })}
        </span>
        <button type="button" className="ets-link" onClick={() => window.open(SETTINGS_URL, "_blank", "noopener")}>
          {t("ext.account.openSettings")}
        </button>
      </div>
      <div className="ets-actions">
        <button type="button" className="ets-btn" onClick={() => window.open(DASHBOARD_URL, "_blank", "noopener")}>
          {t("ext.account.openDashboard")}
        </button>
        <button type="button" className="ets-btn ets-btn--danger" disabled={busy} onClick={() => void logout()}>
          {t("ext.account.logout")}
        </button>
      </div>
    </div>
  )
}