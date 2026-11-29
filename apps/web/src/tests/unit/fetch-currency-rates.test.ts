import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchCurrencyRates } from "@/services/currencies/fetch-currency-rates";

const row = { code: "usd", name: "US Dollar", symbol: "$", rate_from_usd: 1.0 };

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubFetch(response: Response) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("fetchCurrencyRates", () => {
  it("reads a plain list", async () => {
    stubFetch(new Response(JSON.stringify([row]), { status: 200 }));

    expect(await fetchCurrencyRates()).toEqual([row]);
  });

  it("reads a list inside a currencies field", async () => {
    stubFetch(new Response(JSON.stringify({ currencies: [row] }), { status: 200 }));

    expect(await fetchCurrencyRates()).toEqual([row]);
  });

  it("throws when the API fails", async () => {
    stubFetch(new Response("{}", { status: 502 }));

    await expect(fetchCurrencyRates()).rejects.toThrow("The API answered with status 502.");
  });
});