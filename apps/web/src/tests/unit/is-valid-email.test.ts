import { describe, expect, it } from "vitest";

import { isValidEmail } from "@/lib/help/is-valid-email";

describe("isValidEmail", () => {
  it.each([
    ["jane@example.com", true],
    ["jane.doe+help@mail.example.co", true],
    ["a@b.c", true],
    ["", false],
    ["jane", false],
    ["jane@example", false],
    ["jane doe@example.com", false],
    [`${"x".repeat(250)}@example.com`, false],
  ])("%j is %s", (value, valid) => {
    expect(isValidEmail(value)).toBe(valid);
  });
});