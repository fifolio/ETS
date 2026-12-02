"use client";

import { useSubscriptionActions } from "@/hooks/use-subscription-actions";
import { useTranslation } from "@/hooks/use-translation";
import type { SubscriptionDetailsProps } from "@/types/billing";
import { LocalizedText } from "@/components/i18n/localized-text";

export function SubscriptionActions({ status }: SubscriptionDetailsProps) {
  const { t } = useTranslation();
  const { busy, error, manageUrl, cancel } = useSubscriptionActions(status.can_manage);

  return (
    <div>
      {status.can_manage && (
        manageUrl ? (
          <a href={manageUrl} target="_blank" rel="noopener noreferrer">
            {t("app.settings.subscription.manageBilling")}
          </a>
        ) : (
          !error && <span role="status">{t("app.settings.subscription.loadingBilling")}</span>
        )
      )}{" "}
      {status.can_cancel && (
        <button type="button" onClick={cancel} disabled={busy}>
          {t("app.settings.subscription.cancel")}
        </button>
      )}
      {error && <p role="alert"><LocalizedText message={error} /></p>}
    </div>
  );
}