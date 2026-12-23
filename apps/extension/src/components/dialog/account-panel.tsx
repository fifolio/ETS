import { useEffect } from "react"

import { DASHBOARD_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"
import { useSummaryStore } from "~stores/summary/summary-store"

import { AccountCard } from "./account-card"
import { HelpLink } from "./help-link"
import { PreferencesSection } from "./preferences-section"
import { StatusNotices } from "./status-notices"
import { UsageStats } from "./usage-stats"


export function AccountPanel() {
  const t = useTranslate()
  const busy = useAuthStore((state) => state.busy)
  const logout = useAuthStore((state) => state.logout)
  const loadSummary = useSummaryStore((state) => state.load)
  const clearSummary = useSummaryStore((state) => state.clear)

  useEffect(() => {
    void loadSummary()
    return clearSummary // don't keep one account's numbers around after the dialog closes
  }, [loadSummary, clearSummary])

  return (
    <div className="ets-panel">
      <AccountCard />
      <StatusNotices />
      <UsageStats />
      <PreferencesSection />
      <div className="ets-actions">
        <button type="button" className="ets-btn" onClick={() => window.open(DASHBOARD_URL, "_blank", "noopener")}>
          {t("ext.account.openDashboard")}
        </button>
        <button type="button" className="ets-btn ets-btn--danger" disabled={busy} onClick={() => void logout()}>
          {t("ext.account.logout")}
        </button>
      </div>
      <HelpLink />
    </div>
  )
}