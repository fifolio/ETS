import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"

import { AccountPanel } from "./account-panel"
import { LoginForm } from "./login-form"

export function DialogContent() {
  const t = useTranslate()
  const status = useAuthStore((state) => state.status)

  if (status === "loading") {
    return (
      <div className="ets-loading" role="status" aria-label={t("ext.dialog.loading")}>
        <span className="ets-loading__spinner" aria-hidden="true" />
      </div>
    )
  }
  return status === "loggedIn" ? <AccountPanel /> : <LoginForm />
}