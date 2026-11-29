import { useEffect, useState } from "react";

import { pickCurrency } from "@/lib/currency/pick-currency";
import { readCurrencyCode } from "@/lib/currency/read-currency-code";
import { fetchCurrencyRates } from "@/services/currencies/fetch-currency-rates";
import { useAuthStore } from "@/stores/auth/auth-store";
import type { CurrencyInfo } from "@/types/currency";

let pending: Promise<CurrencyInfo[]> | null = null;

/** One request is shared by every price on the page. A failure can be retried. */
function loadOnce(): Promise<CurrencyInfo[]> {
  if (!pending) {
    pending = fetchCurrencyRates().catch((error) => {
      pending = null;
      throw error;
    });
  }
  return pending;
}

/** The user's currency with its rate, or null when prices should be shown in USD only. */
export function useUserCurrency(): CurrencyInfo | null {
  const user = useAuthStore((state) => state.user);
  const [list, setList] = useState<CurrencyInfo[]>([]);

  useEffect(() => {
    let current = true;
    loadOnce()
      .then((rates) => current && setList(rates))
      .catch(() => {
        // without rates the prices simply stay in USD
      });
    return () => {
      current = false;
    };
  }, []);

  return pickCurrency(readCurrencyCode(user), list);
}