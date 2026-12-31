import { describe, expect, it } from "vitest";

import { describeTimeSaved } from "@/lib/time-saved/describe-time-saved";
import { englishTranslate } from "./helpers/translation";

const config = { minutes_per_evaluation: 5, credits_per_evaluation: 1 };

describe("describeTimeSaved", () => {
  it("describes a monthly plan", () => {
    expect(describeTimeSaved(150, config, true, englishTranslate)).toBe(
      "Saves about 12 hours and 30 minutes of evaluation time per month.",
    );
  });

  it("describes a top-up without a period", () => {
    expect(describeTimeSaved(40, config, false, englishTranslate)).toBe(
      "Saves about 3 hours and 20 minutes of evaluation time.",
    );
  });

  it("describes time saved in the past tense", () => {
    expect(describeTimeSaved(40, config, false, englishTranslate, true)).toBe(
      "Saved about 3 hours and 20 minutes of evaluation time.",
    );
  });

  it("follows the credits of the slider", () => {
    expect(describeTimeSaved(58, config, false, englishTranslate)).toBe(
      "Saves about 4 hours and 50 minutes of evaluation time.",
    );
  });

  it("uses singular units for a single saved minute", () => {
    expect(describeTimeSaved(0.2, config, false, englishTranslate)).toBe(
      "Saves about 1 minute of evaluation time.",
    );
  });
});