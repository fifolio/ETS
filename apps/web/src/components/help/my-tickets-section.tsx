"use client";

import { useMyTickets } from "@/hooks/use-my-tickets";
import type { MyTicketsSectionProps } from "@/types/help";

import { TicketCard } from "./ticket-card";

export function MyTicketsSection({ options, version }: MyTicketsSectionProps) {
  const { tickets, error } = useMyTickets(version);

  return (
    <section>
      <h2>Your requests</h2>
      {error && <p role="alert">{error}</p>}
      {!tickets && !error && <p>Loading...</p>}
      {tickets && tickets.length === 0 && <p>You haven&apos;t sent a request yet.</p>}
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