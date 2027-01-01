import { connection } from "next/server";

import { TestimonialList } from "@/components/testimonials/testimonial-list";
import { getPublicTestimonials } from "@/services/testimonials/get-public-testimonials";

export async function LandingTestimonials() {
    await connection();
    const testimonials = await getPublicTestimonials();
    return <TestimonialList testimonials={testimonials} />;
}
