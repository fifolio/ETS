import type { JobBoard } from "@/types/job-boards";
import type { UserMessage } from "@/types/i18n";

/** "Available" when the user's plan includes the board, otherwise the plan that does. */
export function describeBoardAccess(board: JobBoard, available: boolean): UserMessage {
    return available ? "app.jobBoards.boardAvailable" : board.plan_name;
}