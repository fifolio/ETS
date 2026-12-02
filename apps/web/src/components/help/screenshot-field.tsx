"use client";

import { useScreenshotPreview } from "@/hooks/use-screenshot-preview";
import { formatFileSize } from "@/lib/help/format-file-size";
import type { ScreenshotFieldProps } from "@/types/help";
import { useTranslation } from "@/hooks/use-translation";
import { LocalizedText } from "../i18n/localized-text";

export function ScreenshotField({ limits, file, error, onPick }: ScreenshotFieldProps) {
  const { t } = useTranslation();
  const previewUrl = useScreenshotPreview(file);

  return (
    <div>
      <label>
        {t("app.help.screenshot.label")}{" "}
        <input
          type="file"
          accept={limits.screenshot_types.join(",")}
          onChange={(event) => {
            const picked = event.target.files?.[0];
            if (picked) {
              onPick(picked);
            }
            event.target.value = ""; // so the same file can be chosen again after removing it
          }}
        />
      </label>
      <p>
        <small>
          {t("app.help.screenshot.hint", { size: formatFileSize(limits.screenshot_max_bytes) })}
        </small>
      </p>
      {error && <p role="alert"><LocalizedText message={error} /></p>}
      {file && previewUrl && (
        <p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={previewUrl} alt={t("app.help.screenshot.preview")} style={{ maxWidth: 240, maxHeight: 160 }} />
          <br />
          {file.name} ({formatFileSize(file.size)}){" "}
          <button type="button" onClick={() => onPick(null)}>
            {t("app.help.screenshot.remove")}
          </button>
        </p>
      )}
    </div>
  );
}