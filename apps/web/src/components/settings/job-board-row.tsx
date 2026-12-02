import { describeBoardAccess } from "@/lib/job-boards/describe-board-access";
import type { JobBoardRowProps } from "@/types/job-boards";

import { LocalizedText } from "../i18n/localized-text";

export function JobBoardRow({ board, available }: JobBoardRowProps) {
    return (
        <li>
            {board.name} <small>({board.url})</small>: <LocalizedText message={describeBoardAccess(board, available)} />
        </li>
    );
}