"use client";

import { useMyJobBoards } from "@/hooks/use-my-job-boards";
import { useTranslation } from "@/hooks/use-translation";

import { LocalizedText } from "../i18n/localized-text";
import { JobBoardList } from "./job-board-list";

export function JobBoardsSection() {
    const { t } = useTranslation();
    const { all, mine, error } = useMyJobBoards();
    const availableIds = mine?.boards.map((board) => board.id) ?? [];
    const hasLocked = all !== null && mine !== null && all.length > availableIds.length;

    return (
        <section>
            <h2>{t("app.settings.jobBoards.title")}</h2>
            <p>{t("app.settings.jobBoards.description")}</p>
            {error && <p role="alert"><LocalizedText message={error} /></p>}
            {!all && !mine && !error && <p>{t("common.loading")}</p>}
            {all && all.length === 0 && <p>{t("app.settings.jobBoards.empty")}</p>}
            {all && mine && all.length > 0 && <JobBoardList boards={all} availableIds={availableIds} />}
            {hasLocked && <p>{t("app.settings.jobBoards.upgrade")}</p>}
        </section>
    );
}