import type { FormEvent } from "react"

import { WEB_URL } from "~constants/env"
import { useTranslate } from "~hooks/use-translate"
import { AUTH_ERROR_KEYS } from "~lib/auth/auth-error-keys"
import { useAuthStore } from "~stores/auth/auth-store"

export function LoginForm() {
  const t = useTranslate()
  const busy = useAuthStore((state) => state.busy)
  const error = useAuthStore((state) => state.error)
  const login = useAuthStore((state) => state.login)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    void login(String(data.get("email")), String(data.get("password")))
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{t("ext.login.title")}</h2>
      <p>{t("ext.login.subtitle")}</p>
      <label>
        {t("ext.login.email")} <input name="email" type="email" required autoComplete="email" />
      </label>
      <br />
      <label>
        {t("ext.login.password")}{" "}
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      <br />
      <button type="submit" disabled={busy}>
        {busy ? t("ext.login.submitting") : t("ext.login.submit")}
      </button>
      {error && <p role="alert">{t(AUTH_ERROR_KEYS[error])}</p>}
      <p>
        {t("ext.login.noAccount")}{" "}
        <button type="button" onClick={() => window.open(WEB_URL, "_blank", "noopener")}>
          {t("ext.login.openWebsite")}
        </button>
      </p>
    </form>
  )
}