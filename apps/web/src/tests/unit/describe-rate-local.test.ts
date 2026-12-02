import { describe, expect, it } from "vitest";

import { describeRateLocal } from "@/lib/currency/describe-rate-local";
import { englishTranslate } from "./helpers/translation";

const config = { min_usd: 3, max_usd: 50, step_usd: 0.25, credits_per_step: 2, credits_per_usd: 8 };

describe("describeRateLocal", () => {
  it("states the rate in dollars for a USD user", () => {
    expect(describeRateLocal(config, null, englishTranslate)).toBe("$1.00 = 8 credits");
  });

  it("states the rate in the user's currency", () => {
    const tnd = { code: "tnd", name: "Tunisian Dinar", symbol: "TND", rate_from_usd: 3.1 };

    expect(describeRateLocal(config, tnd, englishTranslate)).toBe("about TND 3.10 = 8 credits");
  });

  it("follows the rate of the server's config", () => {
    expect(describeRateLocal({ ...config, credits_per_usd: 10 }, null, englishTranslate)).toBe("$1.00 = 10 credits");
  });
});