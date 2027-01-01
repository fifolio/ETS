/** The job address only when it is a web link. Anything else (like javascript:) is dropped. */
export function safeJobUrl(url: string | null): string | null {
    if (!url) return null;
    try {
        const { protocol } = new URL(url);
        return protocol === "https:" || protocol === "http:" ? url : null;
    } catch {
        return null;
    }
}
