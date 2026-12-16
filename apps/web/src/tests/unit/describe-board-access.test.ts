import { describe, expect, it } from "vitest";

import { describeBoardAccess } from "@/lib/job-boards/describe-board-access";
import { renderEnglishMessage } from "./helpers/translation";

const indeed = {
    id: "indeed",
    name: "Indeed",
    url: "https://www.indeed.com",
    plan: "careershift",
    plan_name: "Career Shift",
};

describe("describeBoardAccess", () => {
    it("says Available when the plan includes the board", () => {
        expect(renderEnglishMessage(describeBoardAccess(indeed, true))).toBe("Available");
    });

    it("names the plan that includes the board when the user's plan doesn't", () => {
        expect(renderEnglishMessage(describeBoardAccess(indeed, false))).toBe("Career Shift");
    });

    it("works for the top plan too", () => {
        expect(renderEnglishMessage(describeBoardAccess({ ...indeed, plan: "urgent", plan_name: "Urgent" }, false))).toBe(
            "Urgent",
        );
    });
});