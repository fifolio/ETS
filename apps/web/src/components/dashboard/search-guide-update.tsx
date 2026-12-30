"use client";

import { LocalizedText } from "@/components/i18n/localized-text";
import { TopUpButton } from "@/components/settings/top-up-button";
import { useCredits } from "@/hooks/use-credits";
import { useTranslation } from "@/hooks/use-translation";
import { canAffordUpdate } from "@/lib/search-guide/can-afford-update";

interface SearchGuideUpdateProps {
    cost: number;
    updating: boolean;
    outOfCredits: boolean;
    error: string;
    onUpdate: () => void;
}

/** Shown when the CV or preferences changed after the guide was made. Updating costs credits. */
export function SearchGuideUpdate({ cost, updating, outOfCredits, error, onUpdate }: SearchGuideUpdateProps) {
    const { t } = useTranslation();
    const { credits } = useCredits();
    const affordable = canAffordUpdate(credits?.total, cost) && !outOfCredits;

    return (
        <div>
            <p>{t("app.dashboard.searchGuide.stale")}</p>
            <button type="button" onClick={onUpdate} disabled={updating || !affordable}>
                {updating
                    ? t("app.dashboard.searchGuide.updating")
                    : t("app.dashboard.searchGuide.update", { cost })}
            </button>
            {!affordable && (
                <>
                    <p role="alert">{t("app.dashboard.searchGuide.noCredits")}</p>
                    <TopUpButton />
                </>
            )}
            {error && <p role="alert"><LocalizedText message={error} /></p>}
        </div>
    );
}
