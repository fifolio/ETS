import type { TicketReceiptViewProps } from "@/types/help";

export function TicketReceiptView({ receipt, loggedIn, onAnother }: TicketReceiptViewProps) {
  return (
    <div role="status">
      <h3>Request received</h3>
      <p>
        Your reference is <strong>{receipt.reference}</strong>.
      </p>
      {receipt.email && <p>We&apos;ll reply to {receipt.email}.</p>}
      <p>
        {loggedIn
          ? "You can follow it under Your requests below, and you'll get a notification when we answer."
          : "Keep this reference. We'll answer by email."}
      </p>
      <button type="button" onClick={onAnother}>
        Send another request
      </button>
    </div>
  );
}