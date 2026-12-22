import { useTranslate } from "~hooks/use-translate"
import { useAuthStore } from "~stores/auth/auth-store"

import { AccountPanel } from "./account-panel"
import { LoginForm } from "./login-form"

export function DialogContent() {
  const t = useTranslate()
  const status = useAuthStore((state) => state.status)

  if (status === "loading") return <p className="ets-panel__text">{t("ext.dialog.loading")}</p>
  return status === "loggedIn" ? <AccountPanel /> : <LoginForm />
}