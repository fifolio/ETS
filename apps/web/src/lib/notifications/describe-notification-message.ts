import { en } from "@/i18n/messages/en";
import type { MessageKey, TranslateFunction, TranslateParams } from "@/types/i18n";

const MESSAGE_KEYS: Record<string, MessageKey> = {
  credits_welcome: "app.notifications.message.creditsWelcome",
  credits_delayed: "app.notifications.message.creditsDelayed",
  credits_renewed: "app.notifications.message.creditsRenewed",
  credits_low: "app.notifications.message.creditsLow",
  credits_out: "app.notifications.message.creditsOut",
  evaluation_completed: "app.notifications.message.evaluationCompleted",
  payment_confirmed: "app.notifications.message.paymentConfirmed",
  plan_activated: "app.notifications.message.planActivated",
  job_boards_enabled: "app.notifications.message.jobBoardsEnabled",
  plan_renewed: "app.notifications.message.planRenewed",
  payment_failed: "app.notifications.message.paymentFailed",
  payment_not_applied: "app.notifications.message.paymentNotApplied",
  refund_processed: "app.notifications.message.refundProcessed",
  subscription_cancelled: "app.notifications.message.subscriptionCancelled",
  subscription_renewing: "app.notifications.message.subscriptionRenewing",
  subscription_ending: "app.notifications.message.subscriptionEnding",
  subscription_ended: "app.notifications.message.subscriptionEnded",
  cv_uploaded: "app.notifications.message.cvUploaded",
  cv_deleted: "app.notifications.message.cvDeleted",
  email_verified: "app.notifications.message.emailVerified",
  password_changed: "app.notifications.message.passwordChanged",
  job_board_suggestion_received: "app.notifications.message.jobBoardSuggestionReceived",
  extension_installed: "app.notifications.message.extensionInstalled",
  feedback_received: "app.notifications.message.feedbackReceived",
  ticket_opened: "app.notifications.message.ticketOpened",
  ticket_answered: "app.notifications.message.ticketAnswered",
  ticket_closed: "app.notifications.message.ticketClosed",
};

const PAYMENT_REASON_KEYS: Record<string, MessageKey> = {
  "the amount was lower than expected": "app.notifications.paymentReason.underpaid",
  "it didn't match our records": "app.notifications.paymentReason.mismatch",
  "the amount isn't valid": "app.notifications.paymentReason.invalidAmount",
  "the currency isn't supported": "app.notifications.paymentReason.unsupportedCurrency",
  "the amount couldn't be read": "app.notifications.paymentReason.unverifiable",
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractParams(template: string, message: string): TranslateParams | null {
  const placeholders: string[] = [];
  const pattern = template
    .split(/(\{\w+\})/g)
    .map((part) => {
      const placeholder = /^\{(\w+)\}$/.exec(part);
      if (placeholder) {
        placeholders.push(placeholder[1]);
        return "(.*)";
      }
      return escapeRegExp(part);
    })
    .join("");
  const match = new RegExp(`^${pattern}$`).exec(message);
  if (!match) {
    return null;
  }

  const params: TranslateParams = {};
  placeholders.forEach((name, index) => {
    params[name] = match[index + 1] ?? "";
  });
  return params;
}

function translateDetails(kind: string, params: TranslateParams, t: TranslateFunction): TranslateParams {
  if (kind === "evaluation_completed") {
    const verdict = params.verdict;
    params.verdict =
      verdict === "smash"
        ? t("app.notifications.verdict.smash")
        : verdict === "pass"
          ? t("app.notifications.verdict.pass")
          : t("app.notifications.verdict.other");
  }
  if (kind === "payment_not_applied") {
    const reason = params.reason;
    const key = typeof reason === "string" ? PAYMENT_REASON_KEYS[reason] : undefined;
    params.reason = t(key ?? "app.notifications.paymentReason.other");
  }
  if (kind === "refund_processed") {
    const effect = params.effect;
    const creditsRemoved = typeof effect === "string" ? /^(\d+) unused credits were removed\.$/.exec(effect) : null;
    if (creditsRemoved) {
      params.effect = t("app.notifications.refundEffect.creditsRemoved", { count: creditsRemoved[1] });
    } else if (effect === "No credits were removed.") {
      params.effect = t("app.notifications.refundEffect.noCreditsRemoved");
    } else if (effect === "Your subscription has ended.") {
      params.effect = t("app.notifications.refundEffect.subscriptionEnded");
    } else if (effect) {
      params.effect = t("app.notifications.refundEffect.other");
    }
  }
  return params;
}

export function describeNotificationMessage(
  kind: string,
  message: string,
  t: TranslateFunction,
): string {
  const key = MESSAGE_KEYS[kind];
  if (!key) {
    return t("app.notifications.message.generic");
  }
  const params = extractParams(en[key], message);
  if (params === null) {
    return t("app.notifications.message.generic");
  }
  return t(key, translateDetails(kind, params, t));
}
