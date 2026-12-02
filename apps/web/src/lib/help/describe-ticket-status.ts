import type { MessageKey, UserMessage } from "@/types/i18n";

const LABELS: Record<string, MessageKey> = {
  open: "app.help.ticketStatus.open",
  answered: "app.help.ticketStatus.answered",
  closed: "app.help.ticketStatus.closed",
};

export function describeTicketStatus(status: string): UserMessage {
  return LABELS[status] ?? status;
}