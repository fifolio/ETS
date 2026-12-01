import { useEffect, useState } from "react";

import { getMyTickets } from "@/services/help/get-my-tickets";
import type { TicketItem } from "@/types/help";

/** The user's tickets, loaded again whenever `version` changes (after sending a new one). */
export function useMyTickets(version: number) {
  const [tickets, setTickets] = useState<TicketItem[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    getMyTickets()
      .then((loaded) => {
        if (current) {
          setTickets(loaded);
          setError("");
        }
      })
      .catch((err) => current && setError(err instanceof Error ? err.message : "Could not load your requests."));
    return () => {
      current = false;
    };
  }, [version]);

  return { tickets, error };
}