"use client";

import { useHelpForm } from "@/hooks/use-help-form";
import { getCategories } from "@/lib/help/get-categories";
import type { TicketFormProps } from "@/types/help";

import { HelpSelect } from "./help-select";
import { HoneypotField } from "./honeypot-field";
import { ScreenshotField } from "./screenshot-field";
import { TicketReceiptView } from "./ticket-receipt-view";

export function TicketForm({ options, onCreated }: TicketFormProps) {
  const form = useHelpForm(options, onCreated);
  const { values, loggedIn } = form;
  const { limits } = options;

  if (form.receipt) {
    return <TicketReceiptView receipt={form.receipt} loggedIn={loggedIn} onAnother={form.startAnother} />;
  }
  return (
    <form onSubmit={form.submit}>
      <p>
        <HelpSelect
          label="What do you need?"
          value={values.type}
          options={options.types}
          placeholder="Choose..."
          onChange={(value) => form.setField("type", value)}
        />
      </p>
      {values.type && (
        <p>
          <HelpSelect
            label="What is it about?"
            value={values.category}
            options={getCategories(options, values.type)}
            placeholder="Choose..."
            onChange={(value) => form.setField("category", value)}
          />
        </p>
      )}
      {values.type === "problem" && (
        <p>
          <HelpSelect
            label="How urgent is it?"
            value={values.urgency}
            options={options.urgencies}
            onChange={(value) => form.setField("urgency", value)}
          />
        </p>
      )}
      <p>
        <label>
          Subject{" "}
          <input
            value={values.subject}
            maxLength={limits.subject_max}
            onChange={(event) => form.setField("subject", event.target.value)}
            required
          />
        </label>
      </p>
      <p>
        <label>
          Describe it in detail
          <br />
          <textarea
            rows={8}
            cols={60}
            value={values.message}
            maxLength={limits.message_max}
            onChange={(event) => form.setField("message", event.target.value)}
            required
          />
        </label>
        <br />
        <small>
          {values.message.length} / {limits.message_max}. Tell us what you did, what you expected, and what
          happened. For a payment, include the date and the amount.
        </small>
      </p>
      <p>
        <label>
          Reply-to email{" "}
          <input
            type="email"
            value={values.contactEmail}
            onChange={(event) => form.setField("contactEmail", event.target.value)}
            required={!loggedIn}
          />
        </label>
        <br />
        <small>
          {loggedIn
            ? "Filled in with your account email. Change it if you want our answer elsewhere."
            : "Required: we answer by email, because you aren't logged in."}
        </small>
      </p>
      <ScreenshotField limits={limits} file={form.screenshot} error={form.screenshotError} onPick={form.pickScreenshot} />
      <HoneypotField value={values.website} onChange={(value) => form.setField("website", value)} />
      {form.error && <p role="alert">{form.error}</p>}
      <button type="submit" disabled={form.busy}>
        {form.busy ? "Sending..." : "Send request"}
      </button>
    </form>
  );
}