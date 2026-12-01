import { formatDate } from "@/lib/format/format-date";
import { describeTicketCategory } from "@/lib/help/describe-ticket-category";
import { describeTicketStatus } from "@/lib/help/describe-ticket-status";
import type { TicketCardProps } from "@/types/help";

const KEEP_LINE_BREAKS = { whiteSpace: "pre-wrap" } as const;

export function TicketCard({ ticket, options }: TicketCardProps) {
  return (
    <li>
      <strong>{ticket.reference}</strong>: {ticket.subject}
      <br />
      <small>
        {describeTicketCategory(options, ticket.help_type, ticket.category)} | {describeTicketStatus(ticket.status)} |{" "}
        {formatDate(ticket.created_at, "")}
      </small>
      <details>
        <summary>Show what you wrote</summary>
        <p style={KEEP_LINE_BREAKS}>{ticket.message}</p>
        {ticket.screenshot_name && <p>Image attachment: {ticket.screenshot_name}</p>}
      </details>
      {ticket.reply && (
        <blockquote>
          <strong>Support answered:</strong>
          <br />
          <span style={KEEP_LINE_BREAKS}>{ticket.reply}</span>
        </blockquote>
      )}
    </li>
  );
}