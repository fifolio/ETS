import { DASHBOARD_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"

export function AccountPanel() {
  const t = useTranslate()
  const email = useAuthStore((state) => state.email)
  const registered = useAuthStore((state) => state.registered)
  const busy = useAuthStore((state) => state.busy)
  const logout = useAuthStore((state) => state.logout)

  return (
    <div>
      <p>{t("ext.account.loggedInAs", { email })}</p>
      {!registered && <p role="alert">{t("ext.account.notRegistered")}</p>}
      <button type="button" onClick={() => window.open(DASHBOARD_URL, "_blank", "noopener")}>
        {t("ext.account.openDashboard")}
      </button>{" "}
      <button type="button" disabled={busy} onClick={() => void logout()}>
        {t("ext.account.logout")}
      </button>
    </div>
  )
}