import { Suspense } from "react";
import { connection } from "next/server";
import { AuthAwareHome } from "@/components/home/auth-aware-home";
import { PublicHomeCopy } from "@/components/home/public-home-copy";
import { SiteTotalsSection } from "@/components/stats/site-totals-section";
import { TestimonialList } from "@/components/testimonials/testimonial-list";
import { getSiteTotals } from "@/services/stats/get-site-totals";
import { getPublicTestimonials } from "@/services/testimonials/get-public-testimonials";

async function HomePageContent() {
  await connection();
  const [testimonials, totals] = await Promise.all([getPublicTestimonials(), getSiteTotals()]);

  return (
    <>
      {totals && <SiteTotalsSection totals={totals} />}
      <TestimonialList testimonials={testimonials} />
    </>
  );
}

export default function HomePage() {
  return (
    <AuthAwareHome
      publicContent={
        <main>
          <PublicHomeCopy />
          <Suspense fallback={null}>
            <HomePageContent />
          </Suspense>
        </main>
      }
    />
  );
}