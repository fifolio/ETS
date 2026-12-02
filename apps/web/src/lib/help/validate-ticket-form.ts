import { getCategories } from "@/lib/help/get-categories";
import { isValidEmail } from "@/lib/help/is-valid-email";
import type { MessageDescriptor } from "@/types/i18n";
import type { HelpOptions, TicketFormValues } from "@/types/help";

/** The first problem with the form, or null. The server checks everything again. */
export function validateTicketForm(
  values: TicketFormValues,
  options: HelpOptions,
  loggedIn: boolean,
): MessageDescriptor | null {
  const { limits } = options;
  if (!options.types.some((item) => item.value === values.type)) {
    return { key: "app.help.validation.needType" };
  }
  if (!getCategories(options, values.type).some((item) => item.value === values.category)) {
    return { key: "app.help.validation.needCategory" };
  }
  const subject = values.subject.trim().length;
  if (subject < limits.subject_min || subject > limits.subject_max) {
    return {
      key: "app.help.validation.subjectLength",
      params: { min: limits.subject_min, max: limits.subject_max },
    };
  }
  const message = values.message.trim().length;
  if (message < limits.message_min || message > limits.message_max) {
    return {
      key: "app.help.validation.messageLength",
      params: { min: limits.message_min, max: limits.message_max },
    };
  }
  const email = values.contactEmail.trim();
  if ((!loggedIn && !email) || (email && !isValidEmail(email))) {
    return { key: "app.help.validation.email" };
  }
  return null;
}