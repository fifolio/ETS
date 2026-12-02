"use client";

import { useMyTickets } from "@/hooks/use-my-tickets";
import { useTranslation } from "@/hooks/use-translation";
import type { MyTicketsSectionProps } from "@/types/help";

import { LocalizedText } from "../i18n/localized-text";
import { TicketCard } from "./ticket-card";

export function MyTicketsSection({ options, version }: MyTicketsSectionProps) {
  const { t } = useTranslation();
  const { tickets, error } = useMyTickets(version);

  return (
    <section>
      <h2>{t("app.help.requestsTitle")}</h2>
      {error && <p role="alert"><LocalizedText message={error} /></p>}
      {!tickets && !error && <p>{t("common.loading")}</p>}
      {tickets && tickets.length === 0 && <p>{t("app.help.requestsEmpty")}</p>}
      {tickets && tickets.length > 0 && (
        <ul>
          {tickets.map((ticket) => (
            <TicketCard key={ticket.reference} ticket={ticket} options={options} />
          ))}
        </ul>
      )}
    </section>
  );
}