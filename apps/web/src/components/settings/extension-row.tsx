import { formatDateTime } from "@/lib/format/format-date-time";
import type { ExtensionRowProps } from "@/types/extension";
import { useTranslation } from "@/hooks/use-translation";

export function ExtensionRow({ extension, onRemove }: ExtensionRowProps) {
    const { t } = useTranslation();
    const browser =
        [extension.browser, extension.browser_version].filter(Boolean).join(" ") || t("app.settings.extensions.unknown");

    return (
        <tr>
            <td>{browser}</td>
            <td>{extension.os || t("app.settings.extensions.unknown")}</td>
            <td>{extension.extension_version || t("app.settings.extensions.unknown")}</td>
            <td>{formatDateTime(extension.installed_at) ?? t("app.settings.extensions.unknown")}</td>
            <td>{formatDateTime(extension.last_used_at) ?? t("app.settings.extensions.never")}</td>
            <td>{extension.evaluation_count}</td>
            <td>
                <button type="button" onClick={() => onRemove(extension.id)}>
                    {t("app.settings.extensions.remove")}
                </button>
            </td>
        </tr>
    );
}