import { apiFetch } from "@/lib/api/api-fetch";
import type { AccountEvent } from "@/types/notifications";

/** Tells the API about a change made in the browser. Best effort: it never throws. */
export async function reportAccountEvent(event: AccountEvent): Promise<void> {
  try {
    await apiFetch("/notifications/account-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event }),
    });
  } catch {
    // a missing notification must never break the action the user just did
  }
}