/**
 * Returns a URL safe for an image source, or null if invalid.
 * - Empty/whitespace/null/undefined → null
 * - Relative path (starts with /) → returned as-is
 * - Remote URL → must be valid; http is normalized to https; other schemes →
 *   null
 */
export function getValidImageSrc(
    value: string | null | undefined,
): string | null {
    const trimmed = typeof value === 'string' ? value.trim() : '';
    if (!trimmed) return null;

    if (trimmed.startsWith('/')) return trimmed;

    // Remote URL: parse and enforce https
    try {
        const parsed = new URL(trimmed);
        if (!parsed.hostname) return null;
        const protocol = parsed.protocol;
        if (protocol === 'https:') return parsed.href;
        if (protocol === 'http:') {
            return parsed.href.replace(/^http:\/\//i, 'https://');
        }
        return null;
    } catch {
        return null;
    }
}
