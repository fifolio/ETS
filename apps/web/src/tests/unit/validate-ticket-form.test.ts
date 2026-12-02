import { describe, expect, it } from "vitest";

import { validateTicketForm } from "@/lib/help/validate-ticket-form";
import type { TicketFormValues } from "@/types/help";
import { renderEnglishMessage } from "./helpers/translation";

import { HELP_OPTIONS, VALID_VALUES } from "../helpers/help-options";

const validate = (overrides: Partial<TicketFormValues>, loggedIn = true) =>
  renderEnglishMessage(validateTicketForm({ ...VALID_VALUES, ...overrides }, HELP_OPTIONS, loggedIn));

describe("validateTicketForm", () => {
  it("accepts a valid form from a logged-in user, who needs no email", () => {
    expect(validate({})).toBeNull();
  });

  it("accepts a valid form from a visitor who gives an email", () => {
    expect(validate({ contactEmail: "visitor@mail.com" }, false)).toBeNull();
  });

  it("accepts a valid different email typed by a logged-in user", () => {
    expect(validate({ contactEmail: "other@mail.com" })).toBeNull();
  });

  it("asks a visitor for an email", () => {
    expect(validate({}, false)).toMatch(/email/);
  });

  it("refuses an email that isn't one", () => {
    expect(validate({ contactEmail: "nope" })).toMatch(/email/);
  });

  it("asks to choose what kind of help is needed", () => {
    expect(validate({ type: "" })).toMatch(/kind of help/);
  });

  it("refuses a category that belongs to the other type", () => {
    expect(validate({ category: "question" })).toMatch(/about/);
  });

  it.each([
    ["too short", "ab"],
    ["too long", "x".repeat(121)],
    ["blank", "   "],
  ])("refuses a %s subject", (_name, subject) => {
    expect(validate({ subject })).toMatch(/subject/);
  });

  it.each([
    ["too short", "too short"],
    ["too long", "x".repeat(5001)],
  ])("refuses a %s message", (_name, message) => {
    expect(validate({ message })).toMatch(/describe it/);
  });
});