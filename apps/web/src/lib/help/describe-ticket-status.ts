const LABELS: Record<string, string> = {
  open: "Open: we'll answer as soon as we can",
  answered: "Answered",
  closed: "Closed",
};

export function describeTicketStatus(status: string): string {
  return LABELS[status] ?? status;
}