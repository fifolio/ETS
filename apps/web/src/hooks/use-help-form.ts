import { type SubmitEvent, useState } from "react";

import { buildTicketFormData } from "@/lib/help/build-ticket-form-data";
import { checkScreenshot } from "@/lib/help/check-screenshot";
import { validateTicketForm } from "@/lib/help/validate-ticket-form";
import { submitHelpTicket } from "@/services/help/submit-help-ticket";
import { useAuthStore } from "@/stores/auth/auth-store";
import type { UserMessage } from "@/types/i18n";
import type { HelpOptions, TicketFormField, TicketFormValues, TicketReceipt } from "@/types/help";

const EMPTY: TicketFormValues = {
  type: "",
  category: "",
  urgency: "normal",
  subject: "",
  message: "",
  contactEmail: "",
  website: "",
};

export function useHelpForm(options: HelpOptions, onCreated: () => void) {
  const user = useAuthStore((state) => state.user);
  const loggedIn = Boolean(user);
  const accountEmail = user?.email ?? "";
  const [values, setValues] = useState<TicketFormValues>({ ...EMPTY, contactEmail: accountEmail });
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotError, setScreenshotError] = useState<UserMessage | "">("");
  const [error, setError] = useState<UserMessage | "">("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<TicketReceipt | null>(null);

  function setField(name: TicketFormField, value: string) {
    // a new type has other categories, so the old category no longer applies
    setValues((current) => (name === "type" ? { ...current, type: value, category: "" } : { ...current, [name]: value }));
  }

  function pickScreenshot(file: File | null) {
    setScreenshotError("");
    if (!file) {
      setScreenshot(null);
      return;
    }
    const problem = checkScreenshot({ name: file.name, type: file.type, size: file.size }, options.limits);
    setScreenshotError(problem ?? "");
    setScreenshot(problem ? null : file);
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (busy) {
      return;
    }
    const problem = validateTicketForm(values, options, loggedIn);
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError("");
    try {
      setReceipt(await submitHelpTicket(buildTicketFormData(values, screenshot), loggedIn));
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "app.help.defaultError");
    } finally {
      setBusy(false);
    }
  }

  function startAnother() {
    setReceipt(null);
    setValues({ ...EMPTY, contactEmail: accountEmail });
    setScreenshot(null);
    setScreenshotError("");
    setError("");
  }

  return { values, loggedIn, screenshot, screenshotError, error, busy, receipt, setField, pickScreenshot, submit, startAnother };
}