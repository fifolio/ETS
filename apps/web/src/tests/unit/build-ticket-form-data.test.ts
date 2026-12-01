import { describe, expect, it } from "vitest";

import { buildTicketFormData } from "@/lib/help/build-ticket-form-data";

import { VALID_VALUES } from "../helpers/help-options";

describe("buildTicketFormData", () => {
  it("sends every field under the name the API expects", () => {
    const data = buildTicketFormData({ ...VALID_VALUES, urgency: "high", contactEmail: "me@mail.com" }, null);

    expect(Object.fromEntries(data.entries())).toEqual({
      type: "problem",
      category: "billing",
      urgency: "high",
      subject: "Charged twice",
      message: "I see two payments on my card for the same top-up.",
      contact_email: "me@mail.com",
      website: "",
    });
  });

  it("makes a request never urgent", () => {
    const data = buildTicketFormData({ ...VALID_VALUES, type: "request", category: "question", urgency: "high" }, null);

    expect(data.get("urgency")).toBe("normal");
  });

  it("trims the text fields", () => {
    const data = buildTicketFormData({ ...VALID_VALUES, subject: "  Hi there  ", contactEmail: " a@b.co " }, null);

    expect(data.get("subject")).toBe("Hi there");
    expect(data.get("contact_email")).toBe("a@b.co");
  });

  it("attaches the screenshot when there is one", () => {
    const file = new File(["x"], "shot.png", { type: "image/png" });

    const data = buildTicketFormData(VALID_VALUES, file);

    expect((data.get("screenshot") as File).name).toBe("shot.png");
  });

  it("sends no screenshot field without one", () => {
    expect(buildTicketFormData(VALID_VALUES, null).has("screenshot")).toBe(false);
  });
});