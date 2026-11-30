import { describe, expect, it } from "vitest";

import { getNotificationIconKey } from "@/lib/notifications/get-notification-icon-key";
import { ICON_PLACEHOLDERS } from "@/lib/notifications/icon-placeholders";

// Every kind the API can send (apps/api/app/constants/notifications.py).
const SERVER_KINDS = [
  "credits_welcome", "credits_delayed", "credits_renewed", "credits_low", "credits_out", "evaluation_completed",
  "payment_confirmed", "plan_activated", "plan_renewed", "payment_failed", "payment_not_applied",
  "refund_processed", "subscription_cancelled", "subscription_renewing", "subscription_ending",
  "subscription_ended", "job_boards_enabled", "cv_uploaded", "cv_deleted", "email_verified", "password_changed",
  "job_board_suggestion_received",
  "extension_installed", "feedback_received", "ticket_opened", "ticket_answered", "ticket_closed",
];

describe("notification icons", () => {
  it("gives every kind the API can send its own icon group", () => {
    for (const kind of SERVER_KINDS) {
      expect(getNotificationIconKey(kind), kind).not.toBe("info");
    }
  });

  it("falls back to the info icon for a kind it doesn't know", () => {
    expect(getNotificationIconKey("something_new")).toBe("info");
  });

  it("has a placeholder for every icon group", () => {
    expect(Object.keys(ICON_PLACEHOLDERS).sort()).toEqual(
      ["account", "credits", "evaluate", "info", "payment", "plan", "support"],
    );
  });
});