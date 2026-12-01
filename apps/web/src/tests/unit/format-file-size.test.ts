import { describe, expect, it } from "vitest";

import { formatFileSize } from "@/lib/help/format-file-size";

describe("formatFileSize", () => {
  it.each([
    [500, "500 B"],
    [2048, "2 KB"],
    [1048576, "1 MB"],
    [3145728, "3 MB"],
    [2516582, "2.4 MB"],
  ])("%i bytes is %s", (bytes, text) => {
    expect(formatFileSize(bytes)).toBe(text);
  });
});