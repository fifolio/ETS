"use client";

import { useScreenshotPreview } from "@/hooks/use-screenshot-preview";
import { formatFileSize } from "@/lib/help/format-file-size";
import type { ScreenshotFieldProps } from "@/types/help";

export function ScreenshotField({ limits, file, error, onPick }: ScreenshotFieldProps) {
  const previewUrl = useScreenshotPreview(file);

  return (
    <div>
      <label>
        Attached image (optional){" "}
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
          One image, such as a screenshot or receipt: PNG, JPEG, or WebP, up to{" "}
          {formatFileSize(limits.screenshot_max_bytes)}.
        </small>
      </p>
      {error && <p role="alert">{error}</p>}
      {file && previewUrl && (
        <p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={previewUrl} alt="Preview of attached image" style={{ maxWidth: 240, maxHeight: 160 }} />
          <br />
          {file.name} ({formatFileSize(file.size)}){" "}
          <button type="button" onClick={() => onPick(null)}>
            Remove
          </button>
        </p>
      )}
    </div>
  );
}