import { connection } from "next/server";

import { SiteTotalsSection } from "@/components/stats/site-totals-section";
import { getSiteTotals } from "@/services/stats/get-site-totals";

export async function LandingTotals() {
    await connection();
    const totals = await getSiteTotals();
    return totals ? <SiteTotalsSection totals={totals} /> : null;
}
