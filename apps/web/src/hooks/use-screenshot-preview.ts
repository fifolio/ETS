import { useEffect, useState } from "react";

/** A temporary address to show the chosen image, released when it changes or the form closes. */
export function useScreenshotPreview(file: File | null): string {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!file) {
      const frame = requestAnimationFrame(() => setUrl(""));
      return () => cancelAnimationFrame(frame);
    }

    const objectUrl = URL.createObjectURL(file);
    const frame = requestAnimationFrame(() => setUrl(objectUrl));

    return () => {
      cancelAnimationFrame(frame);
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return url;
}