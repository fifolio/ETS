import { describe, expect, it } from "vitest";

import { ar } from "@/i18n/messages/ar";
import { en } from "@/i18n/messages/en";
import { translate } from "@/lib/i18n/translate";
import { formatDuration } from "@/lib/time-saved/format-duration";
import type { TranslateFunction } from "@/types/i18n";
import { englishTranslate } from "./helpers/translation";

const arabicTranslate: TranslateFunction = (key, params) =>
  translate(key, params, "ar", ar, en);

describe("formatDuration", () => {
  it.each([
    [0, "0 minutes"],
    [0.5, "30 seconds"],
    [1, "1 minute"],
    [1 + 1 / 60, "1 minute and 1 second"],
    [60, "1 hour"],
    [61, "1 hour and 1 minute"],
    [75, "1 hour and 15 minutes"],
    [120, "2 hours"],
    [60 + 1 / 60, "1 hour and 1 second"],
    [1500, "25 hours"],
  ])("%s minutes is %s", (minutes, text) => {
    expect(formatDuration(minutes, englishTranslate)).toBe(text);
  });

  it("never goes below zero", () => {
    expect(formatDuration(-5, englishTranslate)).toBe("0 minutes");
  });

  it.each([
    [60, "ساعة واحدة"],
    [120, "ساعتان"],
    [180, "3 ساعات"],
    [660, "11 ساعة"],
    [2, "دقيقتان"],
  ])("formats %s minutes with Arabic plural forms", (minutes, text) => {
    expect(formatDuration(minutes, arabicTranslate)).toBe(text);
  });
});