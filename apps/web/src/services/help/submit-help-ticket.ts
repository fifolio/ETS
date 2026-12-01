import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { TicketReceipt } from "@/types/help";

/** A logged-in user sends it with their session; a visitor uses the public endpoint. */
export async function submitHelpTicket(data: FormData, loggedIn: boolean): Promise<TicketReceipt> {
  const response = loggedIn
    ? await apiFetch("/help/tickets", { method: "POST", body: data })
    : await fetch(`${process.env.NEXT_PUBLIC_API_URL}/help/public-tickets`, { method: "POST", body: data });
  if (!response.ok) {
    throw await readApiError(response);
  }
  return response.json();
}