import { useTranslation } from "@/hooks/use-translation";
import type { ExtensionsTableProps } from "@/types/extension";

import { ExtensionRow } from "./extension-row";

export function ExtensionsTable({ extensions, onRemove }: ExtensionsTableProps) {
    const { t } = useTranslation();
    return (
        <table>
            <thead>
                <tr>
                    <th>{t("app.settings.extensions.browser")}</th>
                    <th>{t("app.settings.extensions.system")}</th>
                    <th>{t("app.settings.extensions.extension")}</th>
                    <th>{t("app.settings.extensions.installed")}</th>
                    <th>{t("app.settings.extensions.lastUsed")}</th>
                    <th>{t("app.settings.extensions.evaluations")}</th>
                    <th />
                </tr>
            </thead>
            <tbody>
                {extensions.map((extension) => (
                    <ExtensionRow key={extension.id} extension={extension} onRemove={onRemove} />
                ))}
            </tbody>
        </table>
    );
}