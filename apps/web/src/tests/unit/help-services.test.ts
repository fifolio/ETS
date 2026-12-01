import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));

vi.mock("@/lib/api/api-fetch", () => ({ apiFetch }));

import { getHelpOptions } from "@/services/help/get-help-options";
import { getMyTickets } from "@/services/help/get-my-tickets";
import { submitHelpTicket } from "@/services/help/submit-help-ticket";

import { HELP_OPTIONS } from "../helpers/help-options";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const RECEIPT = { reference: "HT-AAAAAA", status: "open", email: "me@mail.com" };

function stubFetch(response: Response) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  apiFetch.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getHelpOptions", () => {
  it("reads the options without a session", async () => {
    const fetchMock = stubFetch(json(HELP_OPTIONS));

    expect(await getHelpOptions()).toEqual(HELP_OPTIONS);
    expect(fetchMock.mock.calls[0][0]).toContain("/help/options");
  });

  it("throws when the API fails", async () => {
    stubFetch(new Response("{}", { status: 502 }));

    await expect(getHelpOptions()).rejects.toThrow("The API answered with status 502.");
  });
});

describe("submitHelpTicket", () => {
  it("sends a logged-in user's request with their session", async () => {
    apiFetch.mockResolvedValue(json(RECEIPT, 201));
    const data = new FormData();

    expect(await submitHelpTicket(data, true)).toEqual(RECEIPT);
    expect(apiFetch).toHaveBeenCalledWith("/help/tickets", { method: "POST", body: data });
  });

  it("sends a visitor's request to the public endpoint without a session", async () => {
    const fetchMock = stubFetch(json(RECEIPT, 201));
    const data = new FormData();

    expect(await submitHelpTicket(data, false)).toEqual(RECEIPT);
    expect(fetchMock.mock.calls[0][0]).toContain("/help/public-tickets");
    expect(fetchMock.mock.calls[0][1]).toEqual({ method: "POST", body: data });
    expect(apiFetch).not.toHaveBeenCalled();
  });

  it("throws the API's message when a logged-in request is refused", async () => {
    apiFetch.mockResolvedValue(json({ detail: "You have sent several requests today." }, 429));

    await expect(submitHelpTicket(new FormData(), true)).rejects.toThrow("several requests today");
  });

  it("throws the API's message when a visitor's request is refused", async () => {
    stubFetch(json({ detail: "The attached image is larger than 3 MB." }, 413));

    await expect(submitHelpTicket(new FormData(), false)).rejects.toThrow("larger than 3 MB");
  });
});

describe("getMyTickets", () => {
  it("lists the user's requests", async () => {
    apiFetch.mockResolvedValue(json([{ reference: "HT-AAAAAA" }]));

    expect(await getMyTickets()).toEqual([{ reference: "HT-AAAAAA" }]);
    expect(apiFetch).toHaveBeenCalledWith("/help/tickets");
  });

  it("throws the API's message", async () => {
    apiFetch.mockResolvedValue(json({ detail: "Missing token." }, 401));

    await expect(getMyTickets()).rejects.toThrow("Missing token.");
  });
});