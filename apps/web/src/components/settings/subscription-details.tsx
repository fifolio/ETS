import { describeRenewal } from "@/lib/billing/describe-renewal";
import type { SubscriptionDetailsProps } from "@/types/billing";

import { LocalizedText } from "../i18n/localized-text";
import { SubscriptionActions } from "./subscription-actions";

export function SubscriptionDetails({ status }: SubscriptionDetailsProps) {
  return (
    <div>
      <p><LocalizedText message={describeRenewal(status)} /></p>
      {(status.can_manage || status.can_cancel) && <SubscriptionActions status={status} />}
    </div>
  );
}