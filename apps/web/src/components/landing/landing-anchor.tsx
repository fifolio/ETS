import type { LandingAnchorProps } from "@/types/landing";

/** Gives an existing block the #id the navbar links to. */
export function LandingAnchor({ id, children }: LandingAnchorProps) {
    return <div id={id}>{children}</div>;
}
