import { readApiError } from "@/lib/api/read-api-error";
import type { HelpOptions } from "@/types/help";

/** Public: the form is also for people who can't log in. */
export async function getHelpOptions(): Promise<HelpOptions> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/help/options`);
  if (!response.ok) {
    throw await readApiError(response);
  }
  return response.json();
}