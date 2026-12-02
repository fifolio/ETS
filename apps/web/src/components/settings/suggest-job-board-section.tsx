import { SuggestJobBoardForm } from "./suggest-job-board-form";
import { useTranslation } from "@/hooks/use-translation";

export function SuggestJobBoardSection() {
    const { t } = useTranslation();
    return (
        <section>
            <h2>{t("app.settings.suggestBoard.title")}</h2>
            <p>{t("app.settings.suggestBoard.description")}</p>
            <SuggestJobBoardForm />
        </section>
    );
}