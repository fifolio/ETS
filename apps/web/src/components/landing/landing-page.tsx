import { Suspense } from "react";

import { PublicHomeCopy } from "@/components/home/public-home-copy";
import { SECTION_IDS } from "@/constants/landing-sections";

import { LandingAnchor } from "./landing-anchor";
import { LandingSection } from "./landing-section";
import { LandingTestimonials } from "./landing-testimonials";
import { LandingTotals } from "./landing-totals";

export function LandingPage() {
    return (
        <main>
            <PublicHomeCopy />
            <LandingSection id={SECTION_IDS.platforms} titleKey="app.landing.platforms.title" />
            <LandingAnchor id={SECTION_IDS.statistics}>
                <Suspense fallback={null}>
                    <LandingTotals />
                </Suspense>
            </LandingAnchor>
            <LandingSection id={SECTION_IDS.howItWorks} titleKey="app.landing.howItWorks.title" />
            <LandingAnchor id={SECTION_IDS.testimonials}>
                <Suspense fallback={null}>
                    <LandingTestimonials />
                </Suspense>
            </LandingAnchor>
            <LandingSection id={SECTION_IDS.pricing} titleKey="app.landing.pricing.title" />
        </main>
    );
}
