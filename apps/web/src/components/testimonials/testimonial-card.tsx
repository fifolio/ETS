import type { TestimonialCardProps } from "@/types/feedback";
import { formatDuration } from "@/lib/time-saved/format-duration";

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
    const { quote, display_name, role, hours_saved, evaluations } = testimonial;

    return (
        <figure>
            <blockquote>{quote}</blockquote>
            <figcaption>
                {display_name}
                {role ? `, ${role}` : ""}
            </figcaption>
            {hours_saved > 0 && (
                <p>
                    {formatDuration(hours_saved * 60)} saved across {evaluations} evaluations
                </p>
            )}
        </figure>
    );
}