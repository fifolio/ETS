import type { TicketFormValues } from "@/types/help";

/** The multipart form the API expects. Urgency only applies to problems. */
export function buildTicketFormData(values: TicketFormValues, screenshot: File | null): FormData {
  const data = new FormData();
  data.append("type", values.type);
  data.append("category", values.category);
  data.append("urgency", values.type === "problem" ? values.urgency : "normal");
  data.append("subject", values.subject.trim());
  data.append("message", values.message.trim());
  data.append("contact_email", values.contactEmail.trim());
  data.append("website", values.website);
  if (screenshot) {
    data.append("screenshot", screenshot);
  }
  return data;
}