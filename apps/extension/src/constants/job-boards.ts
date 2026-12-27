import type { BoardDefinition } from "~types/board"

import boards from "./job-boards.json"

export const JOB_BOARDS = boards as readonly BoardDefinition[]
