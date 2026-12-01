import { describe, expect, it } from "vitest";

import { getCategories } from "@/lib/help/get-categories";

import { HELP_OPTIONS } from "../helpers/help-options";

describe("getCategories", () => {
  it("lists the categories of a problem", () => {
    expect(getCategories(HELP_OPTIONS, "problem").map((c) => c.value)).toEqual(["login", "billing"]);
  });

  it("lists the categories of a request", () => {
    expect(getCategories(HELP_OPTIONS, "request").map((c) => c.value)).toEqual(["question", "feature"]);
  });

  it("gives nothing for a type that doesn't exist or isn't chosen yet", () => {
    expect(getCategories(HELP_OPTIONS, "complaint")).toEqual([]);
    expect(getCategories(HELP_OPTIONS, "")).toEqual([]);
  });
});