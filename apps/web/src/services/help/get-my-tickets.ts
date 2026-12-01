import { apiFetch } from "@/lib/api/api-fetch";
import { readApiError } from "@/lib/api/read-api-error";
import type { TicketItem } from "@/types/help";

export async function getMyTickets(): Promise<TicketItem[]> {
  const response = await apiFetch("/help/tickets");
  if (!response.ok) {
    throw await readApiError(response);
  }
  return response.json();
}