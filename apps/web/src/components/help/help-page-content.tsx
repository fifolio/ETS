"use client";

import Link from "next/link";
import { useState } from "react";

import { useHelpOptions } from "@/hooks/use-help-options";
import { useAuthStore } from "@/stores/auth/auth-store";

import { FaqSection } from "./faq-section";
import { MyTicketsSection } from "./my-tickets-section";
import { TicketForm } from "./ticket-form";

export function HelpPageContent() {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const { options, error } = useHelpOptions();
  const [version, setVersion] = useState(0);

  return (
    <main>
      <h1>Get help</h1>
      <p>
        Look for a quick answer first. If it doesn&apos;t help, send us a request: about a problem, or simply a
        question or an idea.
      </p>
      <FaqSection />
      <section>
        <h2>Contact support</h2>
        {!user && !loading && (
          <p>
            Can&apos;t log in? You can still write to us here. <Link href="/login">Log in</Link> to follow your
            requests on this page.
          </p>
        )}
        {error && <p role="alert">{error}</p>}
        {(!options || loading) && !error && <p>Loading...</p>}
        {options && !loading && <TicketForm options={options} onCreated={() => setVersion((current) => current + 1)} />}
      </section>
      {user && <MyTicketsSection options={options} version={version} />}
    </main>
  );
}