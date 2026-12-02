"use client";

import { useHelpForm } from "@/hooks/use-help-form";
import { useTranslation } from "@/hooks/use-translation";
import { getCategories } from "@/lib/help/get-categories";
import type { TicketFormProps } from "@/types/help";

import { HelpSelect } from "./help-select";
import { HoneypotField } from "./honeypot-field";
import { ScreenshotField } from "./screenshot-field";
import { TicketReceiptView } from "./ticket-receipt-view";
import { LocalizedText } from "../i18n/localized-text";

export function TicketForm({ options, onCreated }: TicketFormProps) {
  const { t } = useTranslation();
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
          label="app.help.ticket.need"
          value={values.type}
          options={options.types}
          placeholder="app.help.ticket.choose"
          onChange={(value) => form.setField("type", value)}
        />
      </p>
      {values.type && (
        <p>
          <HelpSelect
            label="app.help.ticket.about"
            value={values.category}
            options={getCategories(options, values.type)}
            placeholder="app.help.ticket.choose"
            onChange={(value) => form.setField("category", value)}
          />
        </p>
      )}
      {values.type === "problem" && (
        <p>
          <HelpSelect
            label="app.help.ticket.urgency"
            value={values.urgency}
            options={options.urgencies}
            onChange={(value) => form.setField("urgency", value)}
          />
        </p>
      )}
      <p>
        <label>
          {t("app.help.ticket.subject")}{" "}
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
          {t("app.help.ticket.describe")}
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
          {t("app.help.ticket.descriptionHint", {
            current: values.message.length,
            max: limits.message_max,
          })}
        </small>
      </p>
      <p>
        <label>
          {t("app.help.ticket.replyEmail")}{" "}
          <input
            type="email"
            value={values.contactEmail}
            onChange={(event) => form.setField("contactEmail", event.target.value)}
            required={!loggedIn}
          />
        </label>
        <br />
        <small>
          {t(loggedIn ? "app.help.ticket.loggedInEmailHint" : "app.help.ticket.emailRequiredHint")}
        </small>
      </p>
      <ScreenshotField limits={limits} file={form.screenshot} error={form.screenshotError} onPick={form.pickScreenshot} />
      <HoneypotField value={values.website} onChange={(value) => form.setField("website", value)} />
      {form.error && <p role="alert"><LocalizedText message={form.error} /></p>}
      <button type="submit" disabled={form.busy}>
        {t(form.busy ? "app.help.ticket.sending" : "app.help.ticket.send")}
      </button>
    </form>
  );
}