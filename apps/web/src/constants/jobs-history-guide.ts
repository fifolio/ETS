import type { MessageKey } from "@/types/i18n";

export interface JobsGuideEntry {
    term: MessageKey;
    meaning: MessageKey;
}

export const JOBS_GUIDE: JobsGuideEntry[] = [
    { term: "app.history.col.date", meaning: "app.history.guide.date" },
    { term: "app.history.col.job", meaning: "app.history.guide.job" },
    { term: "app.history.col.board", meaning: "app.history.guide.board" },
    { term: "app.history.col.verdict", meaning: "app.history.guide.verdict" },
    { term: "app.history.col.score", meaning: "app.history.guide.score" },
    { term: "app.history.col.status", meaning: "app.history.guide.status" },
];
