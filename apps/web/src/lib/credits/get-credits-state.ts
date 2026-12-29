import { LOW_EVALUATIONS_LEFT } from "@/constants/credits-card";
import { countEvaluationsLeft } from "@/lib/credits/count-evaluations-left";

export type CreditsState = "empty" | "low" | "ok";

export function getCreditsState(total: number, creditsPerEvaluation: number): CreditsState {
    const left = countEvaluationsLeft(total, creditsPerEvaluation);
    if (left <= 0) {
        return "empty";
    }
    return left <= LOW_EVALUATIONS_LEFT ? "low" : "ok";
}
