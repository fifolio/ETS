export function countEvaluationsLeft(total: number, creditsPerEvaluation: number): number {
    return creditsPerEvaluation > 0 ? Math.floor(total / creditsPerEvaluation) : 0;
}