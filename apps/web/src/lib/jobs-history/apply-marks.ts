import type { EvaluationSummary, JobMarks } from "@/types/jobs-history";

/** Shows the marks the user just saved, without waiting for the list to reload. */
export function applyMarks(items: EvaluationSummary[], marks: JobMarks): EvaluationSummary[] {
    return items.map((item) => (item.id in marks ? { ...item, action: marks[item.id] } : item));
}
