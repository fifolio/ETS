import { useEffect, useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { cancelSubscription } from "@/services/billing/cancel-subscription";
import { getManageUrl } from "@/services/billing/get-manage-url";

export function useSubscriptionActions(canManage: boolean) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [manageUrl, setManageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!canManage) {
      return;
    }

    let cancelled = false;
    getManageUrl()
      .then((url) => {
        if (!cancelled) {
          setManageUrl(url);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "app.settings.subscription.manageFailed");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [canManage]);

  async function cancel() {
    if (!window.confirm(
      t("app.settings.subscription.cancelConfirm")
    )) {
      return;
    }
    setBusy(true);
    setError("");
    try {
      await cancelSubscription();
      window.history.replaceState(window.history.state, "", window.location.pathname);
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "app.settings.subscription.cancelFailed");
    } finally {
      setBusy(false);
    }
  }

  return { busy, error, manageUrl, cancel };
}