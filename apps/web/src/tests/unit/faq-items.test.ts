import { describe, expect, it } from "vitest";

import { FAQ_ITEMS } from "@/lib/help/faq-items";
import { renderEnglishMessage } from "./helpers/translation";

describe("FAQ_ITEMS", () => {
  it("has a question and an answer for every item", () => {
    for (const item of FAQ_ITEMS) {
      expect(renderEnglishMessage(item.question)?.trim()).not.toBe("");
      expect(renderEnglishMessage(item.answer)?.trim().length).toBeGreaterThan(40);
    }
  });

  it("never repeats a question", () => {
    expect(new Set(FAQ_ITEMS.map((item) => renderEnglishMessage(item.question))).size).toBe(FAQ_ITEMS.length);
  });
});