import { getCategories } from "@/lib/help/get-categories";
import { isValidEmail } from "@/lib/help/is-valid-email";
import type { HelpOptions, TicketFormValues } from "@/types/help";

/** The first problem with the form, or "". The server checks everything again. */
export function validateTicketForm(values: TicketFormValues, options: HelpOptions, loggedIn: boolean): string {
  const { limits } = options;
  if (!options.types.some((item) => item.value === values.type)) {
    return "Choose what kind of help you need.";
  }
  if (!getCategories(options, values.type).some((item) => item.value === values.category)) {
    return "Choose what your request is about.";
  }
  const subject = values.subject.trim().length;
  if (subject < limits.subject_min || subject > limits.subject_max) {
    return `The subject must be ${limits.subject_min} to ${limits.subject_max} characters.`;
  }
  const message = values.message.trim().length;
  if (message < limits.message_min || message > limits.message_max) {
    return `Please describe it in ${limits.message_min} to ${limits.message_max} characters, so we can help you.`;
  }
  const email = values.contactEmail.trim();
  if ((!loggedIn && !email) || (email && !isValidEmail(email))) {
    return "Enter an email address we can reply to.";
  }
  return "";
}