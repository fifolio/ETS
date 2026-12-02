import { formatDate } from "@/lib/format/format-date";
import { describeTicketCategory } from "@/lib/help/describe-ticket-category";
import { describeTicketStatus } from "@/lib/help/describe-ticket-status";
import type { TicketCardProps } from "@/types/help";
import { useTranslation } from "@/hooks/use-translation";

import { LocalizedText } from "../i18n/localized-text";

const KEEP_LINE_BREAKS = { whiteSpace: "pre-wrap" } as const;

export function TicketCard({ ticket, options }: TicketCardProps) {
  const { t } = useTranslation();
  return (
    <li>
      <strong>{ticket.reference}</strong>: {ticket.subject}
      <br />
      <small>
        {describeTicketCategory(options, ticket.help_type, ticket.category)} |{" "}
        <LocalizedText message={describeTicketStatus(ticket.status)} /> |{" "}
        {formatDate(ticket.created_at, "")}
      </small>
      <details>
        <summary>{t("app.help.ticket.showWhatYouWrote")}</summary>
        <p style={KEEP_LINE_BREAKS}>{ticket.message}</p>
        {ticket.screenshot_name && <p>{t("app.help.ticket.imageAttachment")} {ticket.screenshot_name}</p>}
      </details>
      {ticket.reply && (
        <blockquote>
          <strong>{t("app.help.ticket.supportAnswered")}</strong>
          <br />
          <span style={KEEP_LINE_BREAKS}>{ticket.reply}</span>
        </blockquote>
      )}
    </li>
  );
}