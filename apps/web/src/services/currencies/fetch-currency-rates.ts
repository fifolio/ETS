import type { CurrencyInfo } from "@/types/currency";

/** The currencies endpoint is public. A plain list and a { currencies: [...] } wrapper both work. */
export async function fetchCurrencyRates(): Promise<CurrencyInfo[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/currencies`);
  if (!response.ok) {
    throw new Error(`The API answered with status ${response.status}.`);
  }
  const body: unknown = await response.json();
  const list = Array.isArray(body) ? body : (body as { currencies?: unknown } | null)?.currencies;
  return Array.isArray(list) ? (list as CurrencyInfo[]) : [];
}