import { DASHBOARD_URL } from "~constants/env";
import { useTranslate } from "~hooks/use-translate";
import { useAuthStore } from "~stores/auth/auth-store";
import { SETTINGS_URL } from "~constants/env";
import { usePreferencesStore } from "~stores/preferences/preferences-store";

export function AccountPanel() {
  const t = useTranslate();
  const email = useAuthStore((state) => state.email);
  const registered = useAuthStore((state) => state.registered);
  const busy = useAuthStore((state) => state.busy);
  const logout = useAuthStore((state) => state.logout);
  const autoEvaluate = usePreferencesStore((state) => state.autoEvaluate);

  return (
    <div>
      <p>{t("ext.account.loggedInAs", { email })}</p>
      <p>
        {t("ext.account.mode", {
          mode: t(
            autoEvaluate ? "ext.account.modeAuto" : "ext.account.modeManual",
          ),
        })}{" "}
        <button
          type="button"
          onClick={() => window.open(SETTINGS_URL, "_blank", "noopener")}
        >
          {t("ext.account.openSettings")}
        </button>
      </p>
      {!registered && <p role="alert">{t("ext.account.notRegistered")}</p>}
      <button
        type="button"
        onClick={() => window.open(DASHBOARD_URL, "_blank", "noopener")}
      >
        {t("ext.account.openDashboard")}
      </button>{" "}
      <button type="button" disabled={busy} onClick={() => void logout()}>
        {t("ext.account.logout")}
      </button>
    </div>
  );
}
