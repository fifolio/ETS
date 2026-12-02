import { describe, expect, it } from "vitest";

import { describeTicketCategory } from "@/lib/help/describe-ticket-category";
import { describeTicketStatus } from "@/lib/help/describe-ticket-status";
import { renderEnglishMessage } from "./helpers/translation";

import { HELP_OPTIONS } from "../helpers/help-options";

describe("describeTicketStatus", () => {
  it.each([
    ["open", "Open: we'll answer as soon as we can"],
    ["answered", "Answered"],
    ["closed", "Closed"],
  ])("%s is %s", (status, text) => {
    expect(renderEnglishMessage(describeTicketStatus(status))).toBe(text);
  });

  it("shows an unknown status as it is", () => {
    expect(renderEnglishMessage(describeTicketStatus("weird"))).toBe("weird");
  });
});

describe("describeTicketCategory", () => {
  it("shows the label of the category", () => {
    expect(renderEnglishMessage(describeTicketCategory(HELP_OPTIONS, "problem", "billing"))).toBe(
      "A payment, subscription, or refund",
    );
  });

  it("falls back to the category itself when it isn't known", () => {
    expect(describeTicketCategory(HELP_OPTIONS, "problem", "old-category")).toBe("old-category");
  });

  it("falls back to the category itself while the options are still loading", () => {
    expect(renderEnglishMessage(describeTicketCategory(null, "problem", "billing"))).toBe("billing");
  });
});